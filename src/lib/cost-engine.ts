import { MODELS, type Model } from "./models";
import type { Workload } from "./schema";

export type LineResult = {
  id:string; currentModel:Model; recommended:Model; currentCost:number; optimizedCost:number;
  downgradeSaving:number; cacheSaving:number; batchSaving:number; routingSaving:number;
  committedSaving:number; options:Model[]; reason:string;
};
const dollars = (n:number) => Math.max(0,n);
export function calculateLine(w:Workload):LineResult {
  const current = MODELS.find(m=>m.id===w.modelId);
  if (!current) throw new Error(`Unknown model: ${w.modelId}`);
  const tokensIn = w.requests*w.inputTokens;
  const tokensOut = w.requests*w.outputTokens;
  const cost = (m:Model, inTokens:number, outTokens:number) => (inTokens*m.input+outTokens*m.output)/1_000_000;
  // A zero-price placeholder must not be used as a current model either: its estimate is unknown.
  if (current.input <= 0 || current.output <= 0) throw new Error(`${current.name} has no verified public price; choose a model with a published rate.`);
  const currentCost = cost(current,tokensIn,tokensOut);
  // A zero-price placeholder is not a valid candidate: it would make estimates falsely free.
  const isPriced = (m:Model) => m.input > 0 && m.output > 0;
  const candidates = MODELS.filter(m=>m.tier===w.quality && m.id!==current.id && isPriced(m))
    .sort((a,b)=>cost(a,tokensIn,tokensOut)-cost(b,tokensIn,tokensOut));
  const recommended = candidates[0] && cost(candidates[0],tokensIn,tokensOut)<currentCost ? candidates[0] : current;
  // Sequential, non-overlapping levers: choose one base model first; then caching OR batch for each request.
  const afterDowngrade = cost(recommended,tokensIn,tokensOut);
  const downgradeSaving = dollars(currentCost-afterDowngrade);
  const batchFraction = w.batchPct/100;
  const cacheFraction = (w.repeatedPrefixPct/100) * (1-batchFraction);
  const cacheRate = recommended.cachedInput ?? recommended.input;
  const cacheSaving = tokensIn*cacheFraction*(recommended.input-cacheRate)/1_000_000;
  const batchSaving = recommended.batchDiscount ? afterDowngrade*batchFraction*recommended.batchDiscount : 0;
  // Conservative routing assumption: only 20% of requests are easy, 50% of those can use
  // a budget model; this applies only to the non-batched, non-cached residual to avoid overlap.
  const residual = Math.max(0,1-batchFraction-cacheFraction);
  const budget = MODELS.filter(m=>m.tier==="budget" && isPriced(m)).sort((a,b)=>a.input+a.output-b.input-b.output)[0];
  const easyShare = .5;
  const routeSaving = budget && recommended.id!==budget.id
    ? Math.max(0, cost(recommended,tokensIn,tokensOut)-cost(budget,tokensIn,tokensOut))*residual*easyShare
    : 0;
  const routingSaving = routeSaving;
  const preCommit = Math.max(0,afterDowngrade-cacheSaving-batchSaving-routingSaving);
  const committedSaving = preCommit*.20;
  const optimizedCost = Math.max(0,preCommit-committedSaving);
  const options = [recommended,...MODELS.filter(m=>m.id!==recommended.id && isPriced(m)).sort((a,b)=>cost(a,tokensIn,tokensOut)-cost(b,tokensIn,tokensOut)).slice(0,2)];
  return {id:w.id,currentModel:current,recommended,currentCost,optimizedCost,downgradeSaving,cacheSaving,batchSaving,routingSaving,committedSaving,options,
    reason: recommended.id===current.id ? "No cheaper model in the selected quality tier; keep the current model and apply eligible pricing levers." : `Lower estimated token cost within the selected ${w.quality} quality tier; validate output quality on a representative evaluation set.`};
}
export function calculateReport(workloads:Workload[]) {
  const lines=workloads.map(calculateLine);
  const currentMonthly=lines.reduce((s,l)=>s+l.currentCost,0);
  const optimizedMonthly=lines.reduce((s,l)=>s+l.optimizedCost,0);
  const savings=Math.max(0,currentMonthly-optimizedMonthly);
  return {lines,currentMonthly,optimizedMonthly,monthlySavings:savings,annualSavings:savings*12,
    levers:{downgrade:lines.reduce((s,l)=>s+l.downgradeSaving,0),caching:lines.reduce((s,l)=>s+l.cacheSaving,0),
      batch:lines.reduce((s,l)=>s+l.batchSaving,0),routing:lines.reduce((s,l)=>s+l.routingSaving,0),
      committed:lines.reduce((s,l)=>s+l.committedSaving,0)}};
}
