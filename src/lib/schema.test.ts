import {describe,it,expect} from "vitest";
import {intakeSchema} from "./schema";
const valid={id:"1",modelId:"gpt-6.2-sol",requests:100,inputTokens:20,outputTokens:10,task:"chat",quality:"balanced",repeatedPrefixPct:20,batchPct:10};
describe("workload schema validation",()=>{
 it("accepts valid extracted workload",()=>expect(intakeSchema.safeParse({workloads:[valid]}).success).toBe(true));
 it("rejects missing workload fields",()=>expect(intakeSchema.safeParse({workloads:[{id:"1"}]}).success).toBe(false));
 it("rejects percentages above 100",()=>expect(intakeSchema.safeParse({workloads:[{...valid,repeatedPrefixPct:101}]}).success).toBe(false));
 it("rejects model IDs outside the provider catalog",()=>expect(intakeSchema.safeParse({workloads:[{...valid,modelId:"made-up-model"}]}).success).toBe(false));
});
