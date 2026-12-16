import { QualityTier } from '../data/models';

export interface Workload {
  id: string;
  name: string;
  modelId: string;
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  qualityRequirement: QualityTier;
  promptCachingPercent: number;
  batchEligiblePercent: number;
  isAiInferred: boolean;
}
