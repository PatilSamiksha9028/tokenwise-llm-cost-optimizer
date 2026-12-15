# Tests

Run with `npm test`.

| File | Coverage |
|---|---|
| `src/lib/cost-engine.test.ts` | Input/output token arithmetic; no downgrade when no cheaper same-tier candidate exists; non-negative optimized cost; annualization; cache/batch allocation non-overlap; no negative downgrade savings; multi-line aggregation; tier matching |
| `src/lib/schema.test.ts` | Valid workload accepted; missing fields rejected; out-of-range percentage rejected |

The repository currently includes 11 automated test cases. Before submission, run them locally and attach the real passing CI run. Additional tests should cover each provider's batch/cache interaction, malformed model IDs, boundary values, routing assumptions and API fallback behavior.
