'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Plus, Trash2, ChevronDown, Loader2, Sparkles } from 'lucide-react';
import { MODELS, PROVIDERS, QualityTier, Model } from '@/src/data/models';
import { Workload } from '@/src/types/workload';
import { ResultsSummary } from './ResultsSummary';

const STORAGE_KEY = 'tokentrim_workloads';

const DEFAULT_WORKLOAD: Omit<Workload, 'id' | 'isAiInferred'> = {
  name: '',
  modelId: 'gpt-4o',
  requestsPerMonth: 100000,
  avgInputTokens: 2000,
  avgOutputTokens: 500,
  qualityRequirement: 'mid',
  promptCachingPercent: 0,
  batchEligiblePercent: 0,
};

const getGroupedModels = (): Record<string, Model[]> => {
  const grouped: Record<string, Model[]> = {};
  MODELS.forEach(model => {
    if (!grouped[model.provider]) grouped[model.provider] = [];
    grouped[model.provider].push(model);
  });
  return grouped;
};

const GROUPED_MODELS = getGroupedModels();

interface WorkloadBuilderProps {
  initialWorkloads?: Workload[];
  onWorkloadsChange?: (workloads: Workload[]) => void;
  onCalculate?: (workloads: Workload[]) => void;
}

const WorkloadBuilder = ({
  initialWorkloads = [],
  onWorkloadsChange,
  onCalculate
}: WorkloadBuilderProps) => {
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    // Lazy initialization - read from localStorage once on mount
    if (typeof window === 'undefined') return [];

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(w => ({ ...w, isAiInferred: w.isAiInferred ?? false }));
        }
      }
      // Fallback to initialWorkloads prop or default
      if (initialWorkloads.length > 0) {
        return initialWorkloads;
      }
      return [{ ...DEFAULT_WORKLOAD, id: crypto.randomUUID(), isAiInferred: false }];
    } catch {
      return [{ ...DEFAULT_WORKLOAD, id: crypto.randomUUID(), isAiInferred: false }];
    }
  });
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    if (workloads.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
      onWorkloadsChange?.(workloads);
    }
  }, [workloads, onWorkloadsChange]);

  const addWorkload = useCallback(() => {
    setWorkloads(prev => [...prev, {
      ...DEFAULT_WORKLOAD,
      id: crypto.randomUUID(),
      isAiInferred: false
    }]);
    setShowResults(false); // Hide results when adding new workload
  }, []);

  const removeWorkload = useCallback((id: string) => {
    setWorkloads(prev => prev.filter(w => w.id !== id));
    setShowResults(false); // Hide results when removing workload
  }, []);

  const updateWorkload = useCallback((id: string, field: keyof Workload, value: unknown) => {
    setWorkloads(prev => prev.map(w =>
      w.id === id
        ? {
            ...w,
            [field]: value,
            isAiInferred: false // Clear AI badge on any user edit
          }
        : w
    ));
    setShowResults(false); // Hide results when editing workload
  }, []);

  const handleCalculate = useCallback(() => {
    setIsCalculating(true);
    // Call parent callback to run cost engine
    onCalculate?.(workloads);
    setShowResults(true);
    setTimeout(() => setIsCalculating(false), 500);
  }, [workloads, onCalculate]);

  // Build model options grouped by provider
  const modelOptions = useMemo(() => {
    return PROVIDERS.map(provider => {
      const models = GROUPED_MODELS[provider.id] || [];
      return {
        label: provider.name,
        options: models.map(m => ({ value: m.id, label: m.name }))
      };
    }).filter(g => g.options.length > 0);
  }, []);

  return (
    <section id="workload-builder" className="py-16 sm:py-24 bg-slate-50/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Build Your <span className="text-indigo-600">Workload Profile</span>
          </h2>
          <p className="mt-2 text-lg text-slate-600 max-w-2xl mx-auto">
            Add each distinct workload. Toggle caching and batch eligibility to see real savings.
          </p>
        </div>

        <div className="space-y-4" role="list" aria-label="Workload entries">
          {workloads.map((workload, index) => (
            <WorkloadRow
              key={workload.id}
              workload={workload}
              index={index}
              modelOptions={modelOptions}
              onUpdate={updateWorkload}
              onRemove={removeWorkload}
              canRemove={workloads.length > 1}
            />
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={addWorkload}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
          >
            <Plus className="h-5 w-5" />
            Add Workload Line
          </button>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={handleCalculate}
            disabled={isCalculating}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isCalculating && <Loader2 className="h-5 w-5 animate-spin" />}
            <span>{isCalculating ? 'Calculating...' : 'Calculate Optimization Savings'}</span>
            <ChevronDown className="h-5 w-5" />
          </button>
          <p className="mt-3 text-sm text-slate-500">
            Results open in a new tab  no data leaves your browser.
          </p>
        </div>

        {showResults && (
          <ResultsSummary workloads={workloads} onClose={() => setShowResults(false)} />
        )}
      </div>
    </section>
  );
};

interface WorkloadRowProps {
  workload: Workload;
  index: number;
  modelOptions: Array<{ label: string; options: Array<{ value: string; label: string }> }>;
  onUpdate: (id: string, field: keyof Workload, value: unknown) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}

const WorkloadRow = React.memo(function WorkloadRow({
  workload,
  index,
  modelOptions,
  onUpdate,
  onRemove,
  canRemove,
}: WorkloadRowProps) {
  const model = MODELS.find(m => m.id === workload.modelId);

  return (
    <article
      className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
      role="listitem"
    >
      {workload.isAiInferred && (
        <div className="absolute -top-3 right-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
            <Sparkles className="h-3 w-3" />
            AI Inferred — Verify
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        {/* Workload Name */}
        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor={`name-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Workload Name
          </label>
          <input
            id={`name-${workload.id}`}
            type="text"
            value={workload.name}
            onChange={e => onUpdate(workload.id, 'name', e.target.value)}
            placeholder={`Workload ${index + 1}`}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
            aria-describedby={`name-hint-${workload.id}`}
          />
        </div>

        {/* Current Model */}
        <div className="sm:col-span-2 lg:col-span-2 xl:col-span-2">
          <label htmlFor={`model-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Current Model
          </label>
          <select
            id={`model-${workload.id}`}
            value={workload.modelId}
            onChange={e => onUpdate(workload.id, 'modelId', e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
          >
            {modelOptions.map(group => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {model && (
            <p id={`model-hint-${workload.id}`} className="mt-1 text-xs text-slate-500">
              {model.providerName} • {model.qualityTier} • {(model.contextWindow.total / 1000).toFixed(0)}k ctx
            </p>
          )}
        </div>

        {/* Requests/Month */}
        <div>
          <label htmlFor={`requests-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Requests / Month
          </label>
          <input
            id={`requests-${workload.id}`}
            type="number"
            min="1"
            max="100000000"
            value={workload.requestsPerMonth}
            onChange={e => onUpdate(workload.id, 'requestsPerMonth', parseInt(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
            inputMode="numeric"
          />
        </div>

        {/* Avg Input Tokens */}
        <div>
          <label htmlFor={`input-tokens-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Avg Input Tokens
          </label>
          <input
            id={`input-tokens-${workload.id}`}
            type="number"
            min="1"
            max="2000000"
            value={workload.avgInputTokens}
            onChange={e => onUpdate(workload.id, 'avgInputTokens', parseInt(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
            inputMode="numeric"
          />
        </div>

        {/* Avg Output Tokens */}
        <div>
          <label htmlFor={`output-tokens-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Avg Output Tokens
          </label>
          <input
            id={`output-tokens-${workload.id}`}
            type="number"
            min="1"
            max="100000"
            value={workload.avgOutputTokens}
            onChange={e => onUpdate(workload.id, 'avgOutputTokens', parseInt(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
            inputMode="numeric"
          />
        </div>

        {/* Quality Requirement */}
        <div>
          <label htmlFor={`quality-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Quality Requirement
          </label>
          <select
            id={`quality-${workload.id}`}
            value={workload.qualityRequirement}
            onChange={e => onUpdate(workload.id, 'qualityRequirement', e.target.value as QualityTier)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-colors"
          >
            <option value="frontier">Frontier (Best)</option>
            <option value="mid">Mid (Balanced)</option>
            <option value="budget">Budget (Cost)</option>
          </select>
        </div>

        {/* Prompt Caching % */}
        <div>
          <label htmlFor={`caching-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Prompt Caching %
          </label>
          <div className="relative">
            <input
              id={`caching-${workload.id}`}
              type="range"
              min="0"
              max="100"
              value={workload.promptCachingPercent}
              onChange={e => onUpdate(workload.id, 'promptCachingPercent', parseInt(e.target.value))}
              className="w-full h-2 appearance-none bg-slate-200 rounded-lg cursor-pointer accent-indigo-600"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={workload.promptCachingPercent}
            />
            <output className="absolute right-0 top-6 text-xs font-mono text-slate-600">
              {workload.promptCachingPercent}%
            </output>
          </div>
          {model && !model.pricing.promptCaching.supported && (
            <p className="mt-1 text-xs text-amber-600">⚠ Not supported by this model</p>
          )}
        </div>

        {/* Batch Eligible % */}
        <div>
          <label htmlFor={`batch-${workload.id}`} className="block text-xs font-medium text-slate-500 mb-1">
            Batch Eligible %
          </label>
          <div className="relative">
            <input
              id={`batch-${workload.id}`}
              type="range"
              min="0"
              max="100"
              value={workload.batchEligiblePercent}
              onChange={e => onUpdate(workload.id, 'batchEligiblePercent', parseInt(e.target.value))}
              className="w-full h-2 appearance-none bg-slate-200 rounded-lg cursor-pointer accent-emerald-600"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={workload.batchEligiblePercent}
            />
            <output className="absolute right-0 top-6 text-xs font-mono text-slate-600">
              {workload.batchEligiblePercent}%
            </output>
          </div>
          {model && !model.pricing.batch.supported && (
            <p className="mt-1 text-xs text-amber-600">⚠ Not supported by this model</p>
          )}
        </div>

        {/* Remove Button */}
        <div className="flex items-end">
          {canRemove && (
            <button
              type="button"
              onClick={() => onRemove(workload.id)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 transition-colors"
              aria-label={`Remove workload ${index + 1}`}
            >
              <Trash2 className="mx-auto h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
});

export { WorkloadBuilder };
