import { MODELS, Model, QualityTier, getModelById, calculateCost, getModelsByTier } from '@/src/data/models';
import { Workload } from '@/src/types/workload';

export interface LeverSavings {
  name: string;
  description: string;
  savings: number; // monthly dollar savings
  optimizedSpend: number; // spend after this lever
}

export interface WorkloadOptimizationResult {
  workloadId: string;
  workloadName: string;
  currentModelId: string;
  currentModelName: string;
  optimizedModelId: string;
  optimizedModelName: string;
  levers: LeverSavings[];
  currentMonthlySpend: number;
  optimizedMonthlySpend: number;
  annualSavings: number;
  recommendedModels: RecommendedModel[];
}

export interface RecommendedModel {
  modelId: string;
  modelName: string;
  providerName: string;
  monthlySpend: number;
  reason: string;
}

export interface OptimizationSummary {
  results: WorkloadOptimizationResult[];
  totalCurrentMonthlySpend: number;
  totalOptimizedMonthlySpend: number;
  totalAnnualSavings: number;
}

/**
 * Find the cheapest model that meets or exceeds the quality requirement
 */
function findCheapestModelForQuality(quality: QualityTier, currentModelId: string): Model {
  const candidates = getModelsByTier(quality);
  if (candidates.length === 0) {
    return getModelById(currentModelId) || MODELS[0];
  }

  // Calculate monthly cost for each candidate (using average workload as proxy)
  // For comparison, we use a standard workload: 1M input, 250k output tokens/month
  const testInput = 1_000_000;
  const testOutput = 250_000;

  let cheapest = candidates[0];
  let cheapestCost = Infinity;

  for (const model of candidates) {
    const cost = calculateCost(model.id, {
      input: testInput,
      output: testOutput,
      isBatch: false,
    });
    if (cost < cheapestCost) {
      cheapestCost = cost;
      cheapest = model;
    }
  }

  return cheapest;
}

/**
 * Find the provider's smallest budget model for smart routing
 */
function findSmallestBudgetModel(providerId: string): Model | null {
  const providerModels = MODELS.filter(m => m.provider === providerId && m.qualityTier === 'budget');
  if (providerModels.length === 0) return null;

  // Return the cheapest budget model from this provider
  let cheapest = providerModels[0];
  let cheapestCost = Infinity;

  const testInput = 1_000_000;
  const testOutput = 250_000;

  for (const model of providerModels) {
    const cost = calculateCost(model.id, { input: testInput, output: testOutput });
    if (cost < cheapestCost) {
      cheapestCost = cost;
      cheapest = model;
    }
  }

  return cheapest;
}

/**
 * Calculate monthly spend for a workload using a specific model
 */
function calculateWorkloadMonthlySpend(
  workload: Workload,
  modelId: string,
  cachingPercent: number = 0,
  batchPercent: number = 0
): number {
  const model = getModelById(modelId);
  if (!model) return 0;

  const monthlyRequests = workload.requestsPerMonth;
  const inputTokensPerRequest = workload.avgInputTokens;
  const outputTokensPerRequest = workload.avgOutputTokens;

  const totalInputTokens = monthlyRequests * inputTokensPerRequest;
  const totalOutputTokens = monthlyRequests * outputTokensPerRequest;

  const cachedInputTokens = totalInputTokens * (cachingPercent / 100);
  const standardInputTokens = totalInputTokens - cachedInputTokens;

  // Calculate base cost (no batch)
  const baseCost = calculateCost(modelId, {
    input: standardInputTokens,
    output: totalOutputTokens,
    cachedRead: cachedInputTokens,
    isBatch: false,
  });

  if (batchPercent === 0) return baseCost;

  // Split into batch and non-batch portions
  const batchRatio = batchPercent / 100;
  const batchRequests = monthlyRequests * batchRatio;
  const nonBatchRequests = monthlyRequests - batchRequests;

  const batchInputTokens = batchRequests * inputTokensPerRequest;
  const batchOutputTokens = batchRequests * outputTokensPerRequest;
  const batchCachedInputTokens = batchInputTokens * (cachingPercent / 100);
  const batchStandardInputTokens = batchInputTokens - batchCachedInputTokens;

  const nonBatchInputTokens = nonBatchRequests * inputTokensPerRequest;
  const nonBatchOutputTokens = nonBatchRequests * outputTokensPerRequest;
  const nonBatchCachedInputTokens = nonBatchInputTokens * (cachingPercent / 100);
  const nonBatchStandardInputTokens = nonBatchInputTokens - nonBatchCachedInputTokens;

  const batchCost = calculateCost(modelId, {
    input: batchStandardInputTokens,
    output: batchOutputTokens,
    cachedRead: batchCachedInputTokens,
    isBatch: true,
  });

  const nonBatchCost = calculateCost(modelId, {
    input: nonBatchStandardInputTokens,
    output: nonBatchOutputTokens,
    cachedRead: nonBatchCachedInputTokens,
    isBatch: false,
  });

  return batchCost + nonBatchCost;
}

/**
 * Main cost engine - calculates optimization for a single workload
 */
export function optimizeWorkload(workload: Workload): WorkloadOptimizationResult {
  const currentModel = getModelById(workload.modelId) || MODELS[0];
  const quality = workload.qualityRequirement;

  // Step 1: Current Spend
  const currentMonthlySpend = calculateWorkloadMonthlySpend(
    workload,
    workload.modelId,
    0, // No caching for current spend baseline
    0  // No batch for current spend baseline
  );

  let runningSpend = currentMonthlySpend;
  const levers: LeverSavings[] = [];

  // Step 2: Model Downgrade
  const cheapestModel = findCheapestModelForQuality(quality, workload.modelId);
  const afterDowngradeSpend = calculateWorkloadMonthlySpend(
    workload,
    cheapestModel.id,
    0,
    0
  );
  const downgradeSavings = runningSpend - afterDowngradeSpend;
  levers.push({
    name: 'Model Downgrade',
    description: `Switched from ${currentModel.name} to ${cheapestModel.name} (${quality})`,
    savings: downgradeSavings,
    optimizedSpend: afterDowngradeSpend,
  });
  runningSpend = afterDowngradeSpend;

  // Step 3: Prompt Caching
  const afterCachingSpend = calculateWorkloadMonthlySpend(
    workload,
    cheapestModel.id,
    workload.promptCachingPercent,
    0
  );
  const cachingSavings = runningSpend - afterCachingSpend;
  levers.push({
    name: 'Prompt Caching',
    description: `Applied ${workload.promptCachingPercent}% cache-read discount on input tokens`,
    savings: cachingSavings,
    optimizedSpend: afterCachingSpend,
  });
  runningSpend = afterCachingSpend;

  // Step 4: Batch Pricing
  const afterBatchSpend = calculateWorkloadMonthlySpend(
    workload,
    cheapestModel.id,
    workload.promptCachingPercent,
    workload.batchEligiblePercent
  );
  const batchSavings = runningSpend - afterBatchSpend;
  levers.push({
    name: 'Batch API',
    description: `Applied 50% batch discount on ${workload.batchEligiblePercent}% of requests`,
    savings: batchSavings,
    optimizedSpend: afterBatchSpend,
  });
  runningSpend = afterBatchSpend;

  // Step 5: Smart Routing (only if model wasn't downgraded to budget)
  let smartRoutingSavings = 0;
  let smartRoutingModel: Model | null = null;

  if (quality !== 'budget') {
    const budgetModel = findSmallestBudgetModel(cheapestModel.provider);
    if (budgetModel) {
      // Route 40% of requests to budget model
      const routedWorkload: Workload = {
        ...workload,
        requestsPerMonth: Math.round(workload.requestsPerMonth * 0.4),
        modelId: budgetModel.id,
      };
      const remainingWorkload: Workload = {
        ...workload,
        requestsPerMonth: Math.round(workload.requestsPerMonth * 0.6),
        modelId: cheapestModel.id,
      };

      const routedSpend = calculateWorkloadMonthlySpend(
        routedWorkload,
        budgetModel.id,
        workload.promptCachingPercent,
        workload.batchEligiblePercent
      );
      const remainingSpend = calculateWorkloadMonthlySpend(
        remainingWorkload,
        cheapestModel.id,
        workload.promptCachingPercent,
        workload.batchEligiblePercent
      );
      const afterRoutingSpend = routedSpend + remainingSpend;
      smartRoutingSavings = runningSpend - afterRoutingSpend;
      smartRoutingModel = budgetModel;
      runningSpend = afterRoutingSpend;
    }
  }

  if (smartRoutingSavings > 0 && smartRoutingModel) {
    levers.push({
      name: 'Smart Routing',
      description: `Routed 40% of simple requests to ${smartRoutingModel.providerName}'s ${smartRoutingModel.name}`,
      savings: smartRoutingSavings,
      optimizedSpend: runningSpend,
    });
  } else {
    levers.push({
      name: 'Smart Routing',
      description: 'Not applicable (already using budget model)',
      savings: 0,
      optimizedSpend: runningSpend,
    });
  }

  // Step 6: Meterline Discount (20% on final optimized spend)
  const meterlineSavings = runningSpend * 0.20;
  const finalSpend = runningSpend - meterlineSavings;
  levers.push({
    name: 'Meterline Discount',
    description: 'Applied 20% volume discount on optimized total',
    savings: meterlineSavings,
    optimizedSpend: finalSpend,
  });

  // Top 3 recommended models
  const recommendedModels = getTopRecommendations(workload, cheapestModel.id);

  return {
    workloadId: workload.id,
    workloadName: workload.name || 'Unnamed Workload',
    currentModelId: workload.modelId,
    currentModelName: currentModel.name,
    optimizedModelId: cheapestModel.id,
    optimizedModelName: cheapestModel.name,
    levers,
    currentMonthlySpend,
    optimizedMonthlySpend: finalSpend,
    annualSavings: (currentMonthlySpend - finalSpend) * 12,
    recommendedModels,
  };
}

/**
 * Get top 3 model recommendations with 1-line reasons
 */
function getTopRecommendations(workload: Workload, optimizedModelId: string): RecommendedModel[] {
  const quality = workload.qualityRequirement;
  const candidates = getModelsByTier(quality);

  // Add the optimized model if not in candidates
  const optimizedModel = getModelById(optimizedModelId);
  const allCandidates = [...new Set([...candidates, optimizedModel].filter((m): m is Model => m !== undefined))];

  const results = allCandidates.map(model => {
    const monthlySpend = calculateWorkloadMonthlySpend(
      workload,
      model.id,
      workload.promptCachingPercent,
      workload.batchEligiblePercent
    );

    let reason = '';
    if (model.id === optimizedModelId) {
      reason = 'Best price for your quality tier';
    } else if (model.provider !== optimizedModel?.provider) {
      reason = `Alternative provider, ${monthlySpend < calculateWorkloadMonthlySpend(workload, optimizedModelId, workload.promptCachingPercent, workload.batchEligiblePercent) ? 'cheaper' : 'more expensive'}`;
    } else {
      reason = `Same provider, ${model.tierCategory} tier`;
    }

    return {
      modelId: model.id,
      modelName: model.name,
      providerName: model.providerName,
      monthlySpend,
      reason,
    };
  });

  // Sort by monthly spend ascending
  results.sort((a, b) => a.monthlySpend - b.monthlySpend);

  return results.slice(0, 3);
}

/**
 * Run optimization for all workloads and return summary
 */
export function runOptimization(workloads: Workload[]): OptimizationSummary {
  const results = workloads.map(optimizeWorkload);

  const totalCurrentMonthlySpend = results.reduce((sum, r) => sum + r.currentMonthlySpend, 0);
  const totalOptimizedMonthlySpend = results.reduce((sum, r) => sum + r.optimizedMonthlySpend, 0);
  const totalAnnualSavings = results.reduce((sum, r) => sum + r.annualSavings, 0);

  return {
    results,
    totalCurrentMonthlySpend,
    totalOptimizedMonthlySpend,
    totalAnnualSavings,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  if (amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(2)}M`;
  }
  if (amount >= 1_000) {
    return `$${(amount / 1_000).toFixed(1)}K`;
  }
  return `$${amount.toFixed(2)}`;
}

/**
 * Format percentage
 */
export function formatPercent(amount: number, base: number): string {
  if (base === 0) return '0%';
  return `${((amount / base) * 100).toFixed(1)}%`;
}