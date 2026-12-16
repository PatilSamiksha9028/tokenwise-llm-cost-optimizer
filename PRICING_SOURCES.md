# Pricing Sources

All amounts below are USD per 1 million tokens unless otherwise noted. Snapshot checked 2026-12-16. Re-check official pricing pages immediately before submission; provider prices, model availability, batch support and promotional periods can change. The app labels these as estimates, not quotes.

## OpenAI
- GPT-6.3 Astra: input $8 / output $40; cached input $0.40.
- GPT-6.2 Sol: input $2 / output $10; cached input $0.10.
- GPT-6 Luna: input $0.10 / output $0.50; cached input $0.01.
- Checked 2026-12-16: https://developers.openai.com/api/docs/pricing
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
- Checked 2026-12-15: https://ai.google.dev/gemini-api/docs/pricing. Recheck all Gemini model IDs, prices, cache rates and batch eligibility before submission.

## Mistral
- Mistral Large 4: input $0.70 / output $2.10; cached input $0.07.
- Mistral Small 4: input $0.15 / output $0.60.
- Ministral 3 3B: input $0.10 / output $0.10.
- URL: https://docs.mistral.ai/inference/pricing
- Note: provider cache and batch support varies by model; engine only applies published values.
- Checked 2026-12-16: https://docs.mistral.ai/inference/pricing

## DeepSeek
- The current official API rate card lists two distinct API model families: DeepSeek V4.1 Flash (`deepseek-flash`) and V4 Pro. It does not expose a third distinct model for this catalog, so the three-model-per-provider requirement remains unmet for DeepSeek. The engine uses peak rates conservatively: Flash input $0.30 / output $1.20 / cache hit $0.006; V4 Pro input $1.32 / output $3.96 / cache hit $0.044. Off-peak rates are lower (half the peak rate); peak windows are defined by DeepSeek in UTC. The current model IDs, prices and schedule should be rechecked before submission.
- Checked 2026-12-16: https://api-docs.deepseek.com/quick_start/pricing/

## Groq (hosted open-weight models)
- GPT-OSS 120B: input $0.33 / output $0.71; cached input $0.17.
- GPT-OSS 20B: input $0.17 / output $0.36; cached input $0.09.
- Qwen 3.8 27B (preview): input $0.80 / output $4.00.
- Llama 3.1 8B Instant is not included: Groq deprecated it for free/developer usage in August 2026 and the production price was contact-sales.
- Batch: Groq documents a 50% batch discount for supported models and states that it does not stack with prompt caching. The app allocates batch and cache shares separately.
- Checked 2026-12-16: https://console.groq.com/docs/model/openai/gpt-oss-120b, https://console.groq.com/docs/model/openai/gpt-oss-20b, https://console.groq.com/docs/model/qwen/qwen3.8-27b, https://console.groq.com/docs/batch, https://console.groq.com/docs/deprecations

## Method
Prices are stored in `src/lib/models.ts`, with source URL and checked date on each record. The current snapshot is not a live feed. Reconciliation is a required pre-launch task. The engine is intentionally conservative when a discount is not explicitly published.
