# Tests

Run with `npm test`.

| File | Coverage |
|---|---|
| `src/lib/cost-engine.test.ts` | Input/output token arithmetic; no downgrade when no cheaper same-tier candidate exists; non-negative optimized cost; annualization; cache/batch allocation non-overlap; no negative downgrade savings; prevents cached and batched traffic from being double-counted; multi-line aggregation; tier matching |
| `src/lib/schema.test.ts` | Valid extracted workload accepted; missing fields rejected; out-of-range percentage rejected; unknown model IDs rejected |

The repository currently includes 13 automated test cases (9 cost-engine tests and 4 schema tests). Before submission, run them locally and attach the real passing CI run. The updated tests in this working patch have not yet been executed because the supplied ZIP did not include a lockfile and dependency installation could not complete in this environment. Additional tests should cover each provider's batch/cache interaction, malformed model IDs, boundary values, routing assumptions and API fallback behavior.
