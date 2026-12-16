# Model Tier Definitions & Classification

This document outlines the methodology for classifying Large Language Models (LLMs) into the tiers used within the TokenTrim optimizer.

## Tier Definitions

We categorize models along two dimensions: **Category** (Capability/Size) and **Quality** (Performance benchmark).

### 1. Category Tiers
*   **Flagship**: The most capable model offered by the provider. Designed for complex reasoning, planning, and high-precision tasks.
*   **Mid-tier**: A balance between speed and intelligence. Ideal for data extraction, summarization, and interactive chat.
*   **Smallest**: Optimized for low latency and high volume. Best for simple classification, translation, and edge-computing use cases.

### 2. Quality Tiers
*   **Frontier**: Models that define the state-of-the-art. They pass the "HumanEval" and "MMLU" benchmarks with highest scores. (e.g., GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro).
*   **Mid**: Models that perform exceptionally well on standard tasks but may lack deep reasoning or multimodal nuance of frontier models.
*   **Budget**: High-efficiency models where cost is the primary optimization metric.

## Comparative Matrix

| Provider | Frontier (Flagship) | Mid (Mid-tier) | Budget (Smallest) |
| :--- | :--- | :--- | :--- |
| **OpenAI** | GPT-4o | o3-mini | GPT-4o mini |
| **Anthropic** | Claude 3.5 Sonnet | Claude 3.5 Haiku | Claude 3 Haiku |
| **Google** | Gemini 1.5 Pro | Gemini 1.5 Flash | Gemini 1.5 Flash-8B |
| **Mistral** | Mistral Large 2 | Mistral Small 3 | Ministral 3B |
| **DeepSeek** | DeepSeek-R1 | DeepSeek-V3 | DeepSeek Coder Lite |
| **Llama** | Llama 3.1 405B | Llama 3.3 70B | Llama 3.1 8B |

## Pricing vs. Quality Analysis

The "Frontier" tier has seen significant price compression in 2024. For example, **DeepSeek-R1** offers frontier-level reasoning at ~20% of the cost of GPT-4o.

| Quality Tier | Avg. Input Price (1M) | Avg. Output Price (1M) | Recommended Use |
| :--- | :--- | :--- | :--- |
| **Frontier** | $2.00 - $3.50 | $5.00 - $15.00 | Complex Logic, Coding, Strategic Planning |
| **Mid** | $0.10 - $1.10 | $0.30 - $4.40 | Translation, Data Extraction, Active Chat |
| **Budget** | $0.04 - $0.25 | $0.04 - $1.25 | Classification, Embeddings Prep, High Volume |

## Recommendations for Developers

1.  **Use Prompt Caching**: If your prompts reuse a large system message or long document, **Anthropic** and **DeepSeek** offer the best ROI with 90% caching discounts.
2.  **Long Context**: If you need to process entire codebases or long PDFs, **Gemini 1.5 Pro** (2M window) is the unmatched leader.
3.  **Cost Optimization**: **DeepSeek-V3** and **GPT-4o mini** are the "Gold Standard" for price-to-performance in 2025.
