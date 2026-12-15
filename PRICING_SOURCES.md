# Pricing Sources

All amounts below are USD per 1 million tokens unless otherwise noted. Snapshot checked 2026-12-15. Re-check official pricing pages immediately before submission; provider prices, model availability, batch support and promotional periods can change. The app labels these as estimates, not quotes.

## OpenAI
- GPT-6.3 Astra: input $8 / output $40; cached input $0.40.
- GPT-6.2 Sol: input $2 / output $10; cached input $0.10.
- GPT-6 Luna: input $0.10 / output $0.50; cached input $0.01.
- Batch: use 50% rate where eligible; check model-specific eligibility.
- URL: https://developers.openai.com/api/docs/pricing

## Anthropic
- Claude Opus 5.5: input $4 / output $20; cache hit $0.20.
- Claude Sonnet 5.5: input $2 / output $10; cache hit $0.10.
- Claude Haiku 5.5: input $0.10 / output $0.50; cache hit $0.01 (standard 0.1x cache-hit multiplier).
- Batch: 50% discount on input and output.
- URL: https://platform.claude.com/docs/en/about-claude/pricing

## Google Gemini
- Gemini 3.1 Pro Preview: input $2 / output $12 for prompts up to 200K; cached input $0.20.
- Gemini 3.8 Flash: input $0.75 / output $3.75; cached input $0.075 (confirm promotional expiry).
- Gemini 3.1 Flash-Lite: input $0.25 / output $1.50; cached input $0.025.
- Batch: 50% where supported by selected model/tier.
- URL: https://ai.google.dev/gemini-api/docs/pricing

## Mistral
- Mistral Large 4: input $0.70 / output $2.10; cached input $0.07.
- Mistral Small 4: input $0.15 / output $0.60.
- Ministral 3 3B: input $0.10 / output $0.10.
- URL: https://docs.mistral.ai/inference/pricing
- Note: provider cache and batch support varies by model; engine only applies published values.

## DeepSeek
- DeepSeek V4 Pro: input $0.435 / output $0.87; cache hit $0.003625 (official platform rate card snapshot).
- DeepSeek V4 Flash: input $0.14 / output $0.28; cache hit $0.0028 (official platform rate card snapshot).
- The checked official platform rate card lists V4 Flash and V4 Pro only. The app includes a clearly labeled non-distinct small-workload proxy to let users model the task tier, but this does not satisfy the requirement for three distinct DeepSeek models. Peak/off-peak pricing behavior must be verified and modeled before production use.
- URL: https://www.deepseek.com/en/platform/

## Groq (hosted open-weight models)
- GPT-OSS 120B: input $0.33 / output $0.71.
- GPT-OSS 20B: input $0.17 / output $0.36.
- Llama 3.1 8B: official page lists contact-sales for the production plan checked; app stores a zero placeholder and the estimate is not meaningful until a public rate or quote is added. It is marked as a placeholder and must be replaced or removed before public launch.
- Batch: Groq documents 50% batch discount for supported models; batch does not stack with cache discounts.
- URLs: https://console.groq.com/docs/models and https://console.groq.com/docs/batch

## Method
Prices are stored in `src/lib/models.ts`, with source URL and checked date on each record. The current snapshot is not a live feed. Reconciliation is a required pre-launch task. The engine is intentionally conservative when a discount is not explicitly published.
