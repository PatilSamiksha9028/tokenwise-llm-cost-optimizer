export type Provider = "OpenAI" | "Anthropic" | "Google" | "Mistral" | "DeepSeek" | "Groq";
export type Quality = "frontier" | "balanced" | "budget";
export type Task = "chat" | "classification" | "summarisation" | "code" | "rag" | "agentic";
export type Model = {
  id: string; name: string; provider: Provider; input: number; output: number;
  cachedInput?: number; batchDiscount?: number; tier: Quality; note: string;
  source: string; checked: string;
};
// USD per 1 million tokens. Prices are snapshots, not a live feed. Verify before production use.
export const MODELS: Model[] = [
  {id:"gpt-6.3-astra",name:"GPT-6.3 Astra",provider:"OpenAI",input:8,output:40,cachedInput:.4,batchDiscount:.5,tier:"frontier",note:"High capability; use when quality is critical.",source:"https://developers.openai.com/api/docs/pricing",checked:"2026-12-15"},
  {id:"gpt-6.2-sol",name:"GPT-6.2 Sol",provider:"OpenAI",input:2,output:10,cachedInput:.1,batchDiscount:.5,tier:"balanced",note:"Balanced general-purpose option.",source:"https://developers.openai.com/api/docs/pricing",checked:"2026-12-15"},
  {id:"gpt-6-luna",name:"GPT-6 Luna",provider:"OpenAI",input:.1,output:.5,cachedInput:.01,batchDiscount:.5,tier:"budget",note:"Low-cost model for simple tasks.",source:"https://developers.openai.com/api/docs/pricing",checked:"2026-12-15"},
  {id:"claude-opus-5.5",name:"Claude Opus 5.5",provider:"Anthropic",input:4,output:20,cachedInput:.2,batchDiscount:.5,tier:"frontier",note:"High capability for complex reasoning.",source:"https://platform.claude.com/docs/en/about-claude/pricing",checked:"2026-12-15"},
  {id:"claude-sonnet-5.5",name:"Claude Sonnet 5.5",provider:"Anthropic",input:2,output:10,cachedInput:.1,batchDiscount:.5,tier:"balanced",note:"Balanced quality and speed.",source:"https://platform.claude.com/docs/en/about-claude/pricing",checked:"2026-12-15"},
  {id:"claude-haiku-5.5",name:"Claude Haiku 5.5",provider:"Anthropic",input:.1,output:.5,cachedInput:.01,batchDiscount:.5,tier:"budget",note:"High-volume extraction and routing.",source:"https://platform.claude.com/docs/en/about-claude/pricing",checked:"2026-12-15"},
  {id:"gemini-3.1-pro-preview",name:"Gemini 3.1 Pro Preview",provider:"Google",input:2,output:12,cachedInput:.2,batchDiscount:.5,tier:"frontier",note:"Preview model; check availability and limits.",source:"https://ai.google.dev/gemini-api/docs/pricing",checked:"2026-12-15"},
  {id:"gemini-3.8-flash",name:"Gemini 3.8 Flash",provider:"Google",input:.75,output:3.75,cachedInput:.075,batchDiscount:.5,tier:"balanced",note:"Flash family general-purpose model.",source:"https://ai.google.dev/gemini-api/docs/pricing",checked:"2026-12-15"},
  {id:"gemini-3.1-flash-lite",name:"Gemini 3.1 Flash-Lite",provider:"Google",input:.25,output:1.5,cachedInput:.025,batchDiscount:.5,tier:"budget",note:"Lower-cost, high-volume workloads.",source:"https://ai.google.dev/gemini-api/docs/pricing",checked:"2026-12-15"},
  {id:"mistral-large-4",name:"Mistral Large 4",provider:"Mistral",input:.7,output:2.1,cachedInput:.07,tier:"frontier",note:"Large generalist model.",source:"https://docs.mistral.ai/inference/pricing",checked:"2026-12-15"},
  {id:"mistral-small-4",name:"Mistral Small 4",provider:"Mistral",input:.15,output:.6,cachedInput:.015,tier:"balanced",note:"Lower-cost generalist model.",source:"https://docs.mistral.ai/inference/pricing",checked:"2026-12-15"},
  {id:"ministral-3-3b",name:"Ministral 3 3B",provider:"Mistral",input:.1,output:.1,cachedInput:.01,tier:"budget",note:"Small model; validate task quality.",source:"https://docs.mistral.ai/inference/pricing",checked:"2026-12-15"},
  {id:"deepseek-v4-pro",name:"DeepSeek V4 Pro",provider:"DeepSeek",input:.435,output:.87,cachedInput:.003625,tier:"frontier",note:"Reasoning-focused option; peak/off-peak pricing can vary.",source:"https://www.deepseek.com/en/platform/",checked:"2026-12-15"},
  {id:"deepseek-v4-flash",name:"DeepSeek V4 Flash",provider:"DeepSeek",input:.14,output:.28,cachedInput:.0028,tier:"balanced",note:"Low-cost general-purpose model.",source:"https://www.deepseek.com/en/platform/",checked:"2026-12-15"},
  {id:"deepseek-v4-flash-small",name:"DeepSeek V4 Flash (small workload proxy)",provider:"DeepSeek",input:.14,output:.28,cachedInput:.0028,tier:"budget",note:"Proxy for task tier only, not a distinct model; DeepSeek publishes only two current API model families in the checked rate card.",source:"https://www.deepseek.com/en/platform/",checked:"2026-12-15"},
  {id:"openai-gpt-oss-120b",name:"GPT-OSS 120B on Groq",provider:"Groq",input:.33,output:.71,batchDiscount:.5,tier:"frontier",note:"Open-weight model served by hosted provider.",source:"https://console.groq.com/docs/models",checked:"2026-12-15"},
  {id:"openai-gpt-oss-20b",name:"GPT-OSS 20B on Groq",provider:"Groq",input:.17,output:.36,batchDiscount:.5,tier:"balanced",note:"Smaller open-weight model served by Groq.",source:"https://console.groq.com/docs/models",checked:"2026-12-15"},
  {id:"llama-3.1-8b-instant",name:"Llama 3.1 8B Instant on Groq",provider:"Groq",input:0,output:0,batchDiscount:.5,tier:"budget",note:"No public numeric price on the checked production rate card; excluded from reliable cost estimates until a quote is available.",source:"https://console.groq.com/docs/models",checked:"2026-12-15"}
];
export const PROVIDERS = ["OpenAI","Anthropic","Google","Mistral","DeepSeek","Groq"] as const;
