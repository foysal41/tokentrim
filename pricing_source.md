# LLM Pricing Sources & References

This document tracks the official pricing sources and version dates for the models integrated into the TokenTrim optimizer.

## Official Pricing Pages

| Provider | Pricing URL | Last Verified |
| :--- | :--- | :--- |
| **OpenAI** | [openai.com/api/pricing](https://openai.com/api/pricing) | 2025-02-15 |
| **Anthropic** | [anthropic.com/pricing](https://www.anthropic.com/pricing) | 2025-02-15 |
| **Google Gemini** | [ai.google.dev/pricing](https://ai.google.dev/pricing) | 2025-02-15 |
| **Mistral AI** | [mistral.ai/technology/#pricing](https://mistral.ai/technology/#pricing) | 2025-02-15 |
| **DeepSeek** | [deepseek.com/pricing](https://www.deepseek.com/pricing) | 2025-02-15 |
| **Together AI** | [together.ai/pricing](https://www.together.ai/pricing) | 2025-02-15 |
| **Groq** | [groq.com/pricing](https://groq.com/pricing) | 2025-02-15 |

## Model Pricing Summary (per 1M Tokens)

| Model | Input | Output | Cache Read | Batch Discount |
| :--- | :--- | :--- | :--- | :--- |
| **GPT-4o** | $2.50 | $10.00 | $1.25 | 50% |
| **Claude 3.5 Sonnet** | $3.00 | $15.00 | $0.30 | 50% |
| **Gemini 1.5 Pro** | $1.25 | $5.00 | $0.31 | 50% |
| **Mistral Large 2** | $2.00 | $6.00 | $1.00 | 50% |
| **DeepSeek-R1** | $0.55 | $2.19 | $0.14 | 0% |
| **Llama 3.1 405B** | $3.50 | $3.50 | N/A | 50% |

## Prompt Caching Details

*   **Anthropic**: Uses a 5-minute TTL by default. A 25% surcharge is added to the input price to "write" the cache, while "reading" from the cache is discounted by 90%.
*   **OpenAI**: Caching is automatic for requests over 1024 tokens. Cached reads are 50% cheaper.
*   **DeepSeek**: Extremely aggressive caching discounts. Cache hits are up to 90% cheaper than misses.
*   **Gemini**: Context caching requires manual setup and includes a storage fee ($1.00 - $4.50 per 1M tokens per hour).

## Batch API Details

*   Most providers offer 50% off standard rates for non-interactive jobs (usually 24-hour turnaround).
*   DeepSeek does not offer a separate Batch API because their real-time off-peak pricing (UTC 16:30-00:30) already provides a ~50% discount.
