# Build Log: Token Optimizer Model Data

**Date:** 2026-12-16

## 1. Directory Structure Setup
- Created `src/data/` directory to house model-related configurations.
- Verified `tsconfig.json` path aliases for proper module resolution.

## 2. Schema Design (`src/data/models.ts`)
- Defined `ProviderId` union for type-safety across providers.
- Implemented `PromptCachingPricing` and `BatchPricing` interfaces to handle provider-specific discount logic.
- Structured `Model` interface to include both qualitative (description, category) and quantitative (pricing, context) data.
- Added `calculateCost` helper function to programmatically estimate costs including cache hits and batch discounts.

## 3. Data Integration
- Populated 18 models across 6 major providers: OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq/Together (Llama).
- Selected a tiered lineup (Flagship, Mid-tier, Smallest) for each provider to ensure coverage from frontier to budget needs.
- **Data Validation:** 
    - Verified OpenAI's newer `o3-mini` pricing.
    - Included DeepSeek-R1 reasoning model pricing.
    - Accounted for Anthropic's unique prompt caching write surcharge vs. read discount.
    - Integrated Google's massive context window limits.

## 4. Documentation
- Created `pricing_source.md` as an authoritative reference for future updates.
- Created `MODEL_TIERS.md` to define the "Frontier/Mid/Budget" classification methodology.
- Synchronized all 3 files to ensure data consistency.

## 5. Decision Log
- **Decision:** Use `groq_together` as a single provider ID for Llama models.
- **Reason:** Most developers use these interchangeably via hosted API providers for open-source weights.
- **Decision:** Prioritize `Claude 3.5 Sonnet` as the Anthropic Flagship over `Claude 3 Opus`.
- **Reason:** 3.5 Sonnet is more intelligent and widely used in production currently.
- **Decision:** Set DeepSeek batch discount to 0%.
- **Reason:** DeepSeek handles "batch" pricing via native off-peak discounts rather than a separate endpoint.
