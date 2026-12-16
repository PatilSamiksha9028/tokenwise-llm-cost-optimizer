# Architecture

```mermaid
flowchart TD
  U[Visitor] --> UI[Next.js workload UI]
  UI --> LS[Browser local storage]
  UI --> AI[POST /api/intake]
  AI --> G[Gemini API - optional]
  G --> Z[Zod schema validation]
  Z --> UI
  UI --> CE[Deterministic cost engine]
  CE --> R[Results and chart]
  R --> DB[Supabase - optional save/read]
  DB --> S[Public read-only report URL]
```

## Data flow
1. Visitor manually enters one or more workloads, or submits a plain-English description.
2. The optional server endpoint sends a length-limited prompt to Gemini and expects JSON.
3. Output is parsed and validated with Zod; errors return a manual-entry fallback message.
4. User reviews and edits fields; the browser persists draft form state in local storage.
5. The deterministic cost engine calculates list-price baseline, model downgrade, caching, batch, routing and committed-capacity estimates.
6. Results are rendered locally. If Supabase server credentials and the SQL schema are configured, the user can save a report and open a public read-only report URL. Email delivery and dynamic social preview images are not implemented yet.

## Stack
Next.js App Router, React, TypeScript, Tailwind CSS, Zod, Vitest, Recharts and optional Supabase/Resend. This provides typed server routes, accessible component primitives and one deployment target.

## Bounded AI cost and latency
AI endpoint has a 4,000-character input cap, a 12-second timeout and a ten-call-per-IP-per-day in-memory development limit. The API key is server-only. This in-memory limit resets on process restart and is not safe for multi-instance production. Before launch, replace it with an atomic shared-store limiter (e.g. Upstash/Redis), enforce a hard provider-side daily budget below $5, monitor usage, and disable AI when budget is reached. The manual form always works.

## Cost-engine order and non-double-counting
1. Pick a lower-priced candidate in the user's selected quality tier.
2. Apply caching only to the repeated-prefix share of non-batched requests.
3. Apply batch discount only to the batch-eligible share; providers that do not support batch discounts receive none.
4. Apply routing only to the residual traffic not allocated to cache or batch.
5. Apply Meterline's assumed 20% committed-capacity discount to remaining cost.
This is a simplified planning estimate. Provider-specific interactions, minimum cache prefixes, batch eligibility and time-dependent prices require a richer pricing-rule engine.

## At 10,000 reports/day
Move calculations to stateless server workers, use database indexes and connection pooling, cache immutable price snapshots, queue email/OG generation, add distributed rate limiting and idempotency, instrument traces/errors, and run load tests. Keep pricing data versioned and auditable.
