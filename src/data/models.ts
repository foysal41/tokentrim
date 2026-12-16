export type ProviderId = 'openai' | 'anthropic' | 'google' | 'mistral' | 'deepseek' | 'groq_together';

export type QualityTier = 'frontier' | 'mid' | 'budget';

export type TierCategory = 'flagship' | 'mid-tier' | 'smallest';

export interface PromptCachingPricing {
  supported: boolean;
  writePricePerMillion: number; // Price to write/create cache
  readPricePerMillion: number;  // Price to read from cache
  minTokens: number;            // Minimum tokens for caching to trigger
}

export interface BatchPricing {
  supported: boolean;
  discountPercent: number;      // e.g., 50 for 50% discount
}

export interface ContextWindow {
  total: number;
  maxOutput: number;
}

export interface ModelPricing {
  inputPerMillion: number;
  outputPerMillion: number;
  promptCaching: PromptCachingPricing;
  batch: BatchPricing;
}

export interface Model {
  id: string;
  name: string;
  provider: ProviderId;
  providerName: string;
  tierCategory: TierCategory;
  qualityTier: QualityTier;
  description: string;
  pricing: ModelPricing;
  contextWindow: ContextWindow;
  multimodal: boolean;
}

export const MODELS: Model[] = [
  // --- OPENAI ---
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'openai',
    providerName: 'OpenAI',
    tierCategory: 'flagship',
    qualityTier: 'frontier',
    description: 'Flagship multimodal model, high intelligence and speed.',
    pricing: {
      inputPerMillion: 2.50,
      outputPerMillion: 10.00,
      promptCaching: {
        supported: true,
        writePricePerMillion: 2.50,
        readPricePerMillion: 1.25,
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 128000,
      maxOutput: 16384,
    },
    multimodal: true,
  },
  {
    id: 'o3-mini',
    name: 'o3-mini',
    provider: 'openai',
    providerName: 'OpenAI',
    tierCategory: 'mid-tier',
    qualityTier: 'mid',
    description: 'High-speed reasoning model for coding and math.',
    pricing: {
      inputPerMillion: 1.10,
      outputPerMillion: 4.40,
      promptCaching: {
        supported: true,
        writePricePerMillion: 1.10,
        readPricePerMillion: 0.55,
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 200000,
      maxOutput: 100000,
    },
    multimodal: false,
  },
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o mini',
    provider: 'openai',
    providerName: 'OpenAI',
    tierCategory: 'smallest',
    qualityTier: 'budget',
    description: 'Affordable, fast model for lightweight tasks.',
    pricing: {
      inputPerMillion: 0.15,
      outputPerMillion: 0.60,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.15,
        readPricePerMillion: 0.075,
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 128000,
      maxOutput: 16384,
    },
    multimodal: true,
  },

  // --- ANTHROPIC ---
  {
    id: 'claude-3-5-sonnet-20241022',
    name: 'Claude 3.5 Sonnet',
    provider: 'anthropic',
    providerName: 'Anthropic',
    tierCategory: 'flagship',
    qualityTier: 'frontier',
    description: 'The most balanced and capable model for coding and logic.',
    pricing: {
      inputPerMillion: 3.00,
      outputPerMillion: 15.00,
      promptCaching: {
        supported: true,
        writePricePerMillion: 3.75, // 25% surcharge for cache write
        readPricePerMillion: 0.30,  // 90% discount for cache hit
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 200000,
      maxOutput: 8192,
    },
    multimodal: true,
  },
  {
    id: 'claude-3-5-haiku-20241022',
    name: 'Claude 3.5 Haiku',
    provider: 'anthropic',
    providerName: 'Anthropic',
    tierCategory: 'mid-tier',
    qualityTier: 'mid',
    description: 'Fast, improved Haiku with near Claude 3 Opus intelligence.',
    pricing: {
      inputPerMillion: 0.80,
      outputPerMillion: 4.00,
      promptCaching: {
        supported: true,
        writePricePerMillion: 1.00,
        readPricePerMillion: 0.08,
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 200000,
      maxOutput: 8192,
    },
    multimodal: false,
  },
  {
    id: 'claude-3-haiku-20240307',
    name: 'Claude 3 Haiku',
    provider: 'anthropic',
    providerName: 'Anthropic',
    tierCategory: 'smallest',
    qualityTier: 'budget',
    description: 'Ultra-fast and cost-effective for high-volume tasks.',
    pricing: {
      inputPerMillion: 0.25,
      outputPerMillion: 1.25,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.30,
        readPricePerMillion: 0.03,
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 200000,
      maxOutput: 4096,
    },
    multimodal: true,
  },

  // --- GOOGLE GEMINI ---
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'google',
    providerName: 'Google Gemini',
    tierCategory: 'flagship',
    qualityTier: 'frontier',
    description: 'Highly intelligent with a massive 2M context window.',
    pricing: {
      inputPerMillion: 1.25,
      outputPerMillion: 5.00,
      promptCaching: {
        supported: true,
        writePricePerMillion: 1.25,
        readPricePerMillion: 0.3125, // 75% discount
        minTokens: 32768,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 2097152,
      maxOutput: 8192,
    },
    multimodal: true,
  },
  {
    id: 'gemini-1.5-flash',
    name: 'Gemini 1.5 Flash',
    provider: 'google',
    providerName: 'Google Gemini',
    tierCategory: 'mid-tier',
    qualityTier: 'mid',
    description: 'Fast, lightweight and optimized for multimodal speed.',
    pricing: {
      inputPerMillion: 0.075,
      outputPerMillion: 0.30,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.075,
        readPricePerMillion: 0.01875,
        minTokens: 32768,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 1048576,
      maxOutput: 8192,
    },
    multimodal: true,
  },
  {
    id: 'gemini-1.5-flash-8b',
    name: 'Gemini 1.5 Flash-8B',
    provider: 'google',
    providerName: 'Google Gemini',
    tierCategory: 'smallest',
    qualityTier: 'budget',
    description: 'Smallest, ultra-fast model for high-frequency low-cost tasks.',
    pricing: {
      inputPerMillion: 0.0375,
      outputPerMillion: 0.15,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.0375,
        readPricePerMillion: 0.01,
        minTokens: 32768,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 1048576,
      maxOutput: 8192,
    },
    multimodal: true,
  },

  // --- MISTRAL AI ---
  {
    id: 'mistral-large-latest',
    name: 'Mistral Large 2',
    provider: 'mistral',
    providerName: 'Mistral AI',
    tierCategory: 'flagship',
    qualityTier: 'frontier',
    description: 'Mistral\'s most advanced model with top-tier performance.',
    pricing: {
      inputPerMillion: 2.00,
      outputPerMillion: 6.00,
      promptCaching: {
        supported: true,
        writePricePerMillion: 2.00,
        readPricePerMillion: 1.00, // 50% discount
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 128000,
      maxOutput: 8192,
    },
    multimodal: false,
  },
  {
    id: 'mistral-small-latest',
    name: 'Mistral Small 3',
    provider: 'mistral',
    providerName: 'Mistral AI',
    tierCategory: 'mid-tier',
    qualityTier: 'mid',
    description: 'Efficient, fast, and high-quality for common tasks.',
    pricing: {
      inputPerMillion: 0.20,
      outputPerMillion: 0.60,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.20,
        readPricePerMillion: 0.10,
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 128000,
      maxOutput: 8192,
    },
    multimodal: false,
  },
  {
    id: 'ministral-3b-latest',
    name: 'Ministral 3B',
    provider: 'mistral',
    providerName: 'Mistral AI',
    tierCategory: 'smallest',
    qualityTier: 'budget',
    description: 'World-class performance for edge computing and low-latency.',
    pricing: {
      inputPerMillion: 0.04,
      outputPerMillion: 0.04,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.04,
        readPricePerMillion: 0.02,
        minTokens: 1024,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 128000,
      maxOutput: 4096,
    },
    multimodal: false,
  },

  // --- DEEPSEEK ---
  {
    id: 'deepseek-reasoner',
    name: 'DeepSeek-R1',
    provider: 'deepseek',
    providerName: 'DeepSeek',
    tierCategory: 'flagship',
    qualityTier: 'frontier',
    description: 'State-of-the-art reasoning model using reinforcement learning.',
    pricing: {
      inputPerMillion: 0.55,
      outputPerMillion: 2.19,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.55,
        readPricePerMillion: 0.14, // 75% discount
        minTokens: 64,
      },
      batch: {
        supported: false,
        discountPercent: 0,
      },
    },
    contextWindow: {
      total: 64000,
      maxOutput: 8192,
    },
    multimodal: false,
  },
  {
    id: 'deepseek-chat',
    name: 'DeepSeek-V3',
    provider: 'deepseek',
    providerName: 'DeepSeek',
    tierCategory: 'mid-tier',
    qualityTier: 'mid',
    description: 'General-purpose Mixture-of-Experts model, very cost-effective.',
    pricing: {
      inputPerMillion: 0.14,
      outputPerMillion: 0.28,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.14,
        readPricePerMillion: 0.014, // 90% discount
        minTokens: 64,
      },
      batch: {
        supported: false,
        discountPercent: 0,
      },
    },
    contextWindow: {
      total: 64000,
      maxOutput: 8192,
    },
    multimodal: false,
  },
  {
    id: 'deepseek-coder-lite',
    name: 'DeepSeek Coder Lite',
    provider: 'deepseek',
    providerName: 'DeepSeek',
    tierCategory: 'smallest',
    qualityTier: 'budget',
    description: 'Highly capable coding model in a lightweight package.',
    pricing: {
      inputPerMillion: 0.07,
      outputPerMillion: 0.14,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.07,
        readPricePerMillion: 0.014,
        minTokens: 64,
      },
      batch: {
        supported: false,
        discountPercent: 0,
      },
    },
    contextWindow: {
      total: 64000,
      maxOutput: 4096,
    },
    multimodal: false,
  },

  // --- GROQ / TOGETHER (LLAMA) ---
  {
    id: 'llama-3.1-405b',
    name: 'Llama 3.1 405B',
    provider: 'groq_together',
    providerName: 'Together/Groq Llama',
    tierCategory: 'flagship',
    qualityTier: 'frontier',
    description: 'The open flagship champion, competitive with GPT-4o.',
    pricing: {
      inputPerMillion: 3.50,
      outputPerMillion: 3.50,
      promptCaching: {
        supported: false,
        writePricePerMillion: 3.50,
        readPricePerMillion: 3.50,
        minTokens: 0,
      },
      batch: {
        supported: true,
        discountPercent: 50,
      },
    },
    contextWindow: {
      total: 131072,
      maxOutput: 4096,
    },
    multimodal: false,
  },
  {
    id: 'llama-3.3-70b',
    name: 'Llama 3.3 70B',
    provider: 'groq_together',
    providerName: 'Groq/Together Llama',
    tierCategory: 'mid-tier',
    qualityTier: 'mid',
    description: 'The workhorse 70B model, extremely fast on Groq LPUs.',
    pricing: {
      inputPerMillion: 0.59,
      outputPerMillion: 0.79,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.59,
        readPricePerMillion: 0.295, // 50% discount on Groq
        minTokens: 1024,
      },
      batch: {
        supported: false,
        discountPercent: 0,
      },
    },
    contextWindow: {
      total: 128000,
      maxOutput: 32768,
    },
    multimodal: false,
  },
  {
    id: 'llama-3.1-8b',
    name: 'Llama 3.1 8B',
    provider: 'groq_together',
    providerName: 'Groq/Together Llama',
    tierCategory: 'smallest',
    qualityTier: 'budget',
    description: 'Instant response times for high-throughput applications.',
    pricing: {
      inputPerMillion: 0.05,
      outputPerMillion: 0.08,
      promptCaching: {
        supported: true,
        writePricePerMillion: 0.05,
        readPricePerMillion: 0.025,
        minTokens: 1024,
      },
      batch: {
        supported: false,
        discountPercent: 0,
      },
    },
    contextWindow: {
      total: 128000,
      maxOutput: 8192,
    },
    multimodal: false,
  },
];

export const PROVIDERS = [
  { id: 'openai', name: 'OpenAI' },
  { id: 'anthropic', name: 'Anthropic' },
  { id: 'google', name: 'Google Gemini' },
  { id: 'mistral', name: 'Mistral AI' },
  { id: 'deepseek', name: 'DeepSeek' },
  { id: 'groq_together', name: 'Together/Groq Llama' },
];

export function getModelById(id: string): Model | undefined {
  return MODELS.find(m => m.id === id);
}

export function getModelsByProvider(provider: ProviderId): Model[] {
  return MODELS.filter(m => m.provider === provider);
}

export function getModelsByTier(tier: QualityTier): Model[] {
  return MODELS.filter(m => m.qualityTier === tier);
}

export function calculateCost(
  modelId: string,
  tokens: { input: number; output: number; cachedRead?: number; isBatch?: boolean }
): number {
  const model = getModelById(modelId);
  if (!model) return 0;

  const { input, output, cachedRead = 0, isBatch = false } = tokens;
  const pricing = model.pricing;

  let inputPrice = pricing.inputPerMillion;
  let outputPrice = pricing.outputPerMillion;

  if (isBatch && pricing.batch.supported) {
    const multiplier = (100 - pricing.batch.discountPercent) / 100;
    inputPrice *= multiplier;
    outputPrice *= multiplier;
  }

  const standardInputTokens = input - cachedRead;
  const inputCost = (standardInputTokens / 1000000) * inputPrice;
  const outputCost = (output / 1000000) * outputPrice;

  let cacheReadCost = 0;
  if (cachedRead > 0 && pricing.promptCaching.supported) {
    cacheReadCost = (cachedRead / 1000000) * pricing.promptCaching.readPricePerMillion;
  } else if (cachedRead > 0) {
    // If not supported, treat as standard input
    cacheReadCost = (cachedRead / 1000000) * inputPrice;
  }

  return inputCost + outputCost + cacheReadCost;
}
