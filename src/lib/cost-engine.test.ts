import {describe,it,expect} from "vitest";
import {calculateLine,calculateReport} from "./cost-engine";
import type {Workload} from "./schema";
const base:Workload={id:"t1",modelId:"gpt-6.3-astra",requests:10000,inputTokens:1000,outputTokens:500,task:"chat",quality:"frontier",repeatedPrefixPct:0,batchPct:0};
describe("deterministic cost engine",()=>{
 it("calculates input and output token costs per million",()=>{const r=calculateLine(base);expect(r.currentCost).toBeCloseTo(280)});
 it("keeps current model when no cheaper model in requested tier",()=>{const r=calculateLine({...base,modelId:"openai-gpt-oss-120b"});expect(r.recommended.id).toBe("openai-gpt-oss-120b")});
 it("returns non-negative optimized cost",()=>{expect(calculateLine({...base,quality:"budget"}).optimizedCost).toBeGreaterThanOrEqual(0)});
 it("calculates annual savings as twelve months",()=>{const r=calculateReport([{...base,quality:"budget"}]);expect(r.annualSavings).toBeCloseTo(r.monthlySavings*12)});
 it("does not apply caching to batch share",()=>{const r=calculateLine({...base,quality:"frontier",repeatedPrefixPct:100,batchPct:100});expect(r.cacheSaving).toBe(0)});
 it("does not produce negative savings for a cheaper current model",()=>{const r=calculateLine({...base,modelId:"ministral-3-3b",quality:"budget"});expect(r.downgradeSaving).toBe(0)});
 it("does not double-count cached and batched traffic",()=>{const r=calculateLine({...base,repeatedPrefixPct:60,batchPct:50});expect(r.cacheSaving).toBeLessThanOrEqual(r.currentCost);expect(r.cacheSaving+r.batchSaving).toBeLessThanOrEqual(r.currentCost);});
 it("supports multiple workload lines",()=>{const r=calculateReport([base,{...base,id:"t2"}]);expect(r.lines).toHaveLength(2)});
 it("uses the chosen tier for downgrade recommendation",()=>{const r=calculateLine({...base,quality:"balanced"});expect(r.recommended.tier).toBe("balanced")});
});

