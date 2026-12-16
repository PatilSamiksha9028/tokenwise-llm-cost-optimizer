import { MODELS } from "./models";
import { z } from "zod";
export const workloadSchema = z.object({
  id: z.string().min(1), modelId: z.string().refine((id: string)=>MODELS.some((model)=>model.id===id), "Unknown model ID"),
  requests: z.number().int().positive().max(100_000_000),
  inputTokens: z.number().int().nonnegative().max(2_000_000),
  outputTokens: z.number().int().nonnegative().max(2_000_000),
  task: z.enum(["chat","classification","summarisation","code","rag","agentic"]),
  quality: z.enum(["frontier","balanced","budget"]),
  repeatedPrefixPct: z.number().min(0).max(100),
  batchPct: z.number().min(0).max(100),
});
export const intakeSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(10)
});
export type Workload = z.infer<typeof workloadSchema>;
