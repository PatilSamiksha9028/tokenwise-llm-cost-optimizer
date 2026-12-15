# Model Tiers

Tiers are workload-specific heuristics, not universal rankings. This initial dataset uses provider positioning, model size/capability descriptions and public benchmark materials where available. It is not a substitute for an apples-to-apples evaluation on the user's own prompts.

| Provider/model family | Initial tier | Suggested tasks | Evidence / limitation |
|---|---|---|---|
| OpenAI GPT-6.3 Astra | Frontier | Complex reasoning, agentic, difficult code | Official model/pricing documentation; run task-specific benchmark before placement |
| OpenAI GPT-6.2 Sol | Balanced | Chat, RAG, code assistance | Official model/pricing documentation; relative tier is judgment |
| OpenAI GPT-6 Luna | Budget | Classification, extraction, simple summaries | Official model/pricing documentation; relative tier is judgment |
| Claude Opus 5.5 | Frontier | Agentic, complex reasoning/code | Anthropic describes long-running agentic coding/knowledge work |
| Claude Sonnet 5.5 | Balanced | General chat, RAG, code | Anthropic positions as speed/intelligence balance |
| Claude Haiku 5.5 | Budget | Classification, extraction, routing | Anthropic describes high-volume, latency-sensitive tasks |
| Gemini 3.1 Pro Preview | Frontier | Complex reasoning | Preview status; use caution |
| Gemini 3.8 Flash | Balanced | General chat, summaries | Google model documentation; task-specific quality must be measured |
| Gemini 3.1 Flash-Lite | Budget | High-volume extraction/classification | Google model card includes benchmark results; do not extrapolate to all tasks |
| Mistral Large 4 | Frontier | Complex generalist tasks | Provider family positioning; judgment |
| Mistral Small 4 | Balanced | Chat, summarization | Provider pricing/family documentation; judgment |
| Ministral 3 3B | Budget | Simple extraction/classification | Small model size; evaluate errors carefully |
| DeepSeek V4 Pro | Frontier | Reasoning and agentic tasks | Provider product positioning; judgment |
| DeepSeek V4 Flash | Balanced | Chat, extraction, RAG | Provider product positioning; judgment |
| Groq-hosted GPT-OSS 120B | Frontier | Complex reasoning | Hosted open-weight model; benchmark by task |
| Groq-hosted GPT-OSS 20B | Balanced | General tasks | Model family positioning; judgment |
| Groq-hosted Llama 3.1 8B | Budget | Simple classification | Model size heuristic; price is not verified in current sample |

## Sources
- OpenAI: https://developers.openai.com/api/docs/models
- Anthropic: https://platform.claude.com/docs/en/about-claude/models/overview
- Google model card: https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-5-Flash-Lite-Model-Card.pdf
- Mistral: https://docs.mistral.ai/models/
- DeepSeek: https://www.deepseek.com/
- Groq model list: https://console.groq.com/docs/models

## Requirement gaps
The checked DeepSeek official rate card exposes two distinct current model families, not three. The third catalog row is explicitly a tiering proxy, not a separate model, and therefore does not meet the assignment requirement for three distinct models per provider. Groq Llama 3.1 8B has no public numeric production price on the checked page, so it cannot produce a defensible estimate. Resolve these gaps before submission.

## Judgment notes
Quality tiers are only candidate filters for the MVP. Real placement should be task-specific and supported by benchmark results on a fixed evaluation set (accuracy, exact match, rubric score, latency and error rate). Do not tell a user that a cheaper model "meets quality" without evaluating their workload.
