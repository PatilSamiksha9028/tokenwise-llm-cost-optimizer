# TokenWise — LLM Cost Optimizer

TokenWise is a free cost-estimation tool for engineers and founders who want to understand LLM API spend. It accepts multiple workloads, supports manual and optional plain-English intake, and produces a deterministic estimate with model and pricing-lever comparisons.

> Assignment note: This is an in-progress MVP. Supabase-backed report save/read code is included in this patch but still needs credentials and end-to-end verification. Transactional email, dynamic social preview images, production rate limiting, a hard $5/day AI spend cap, and verified task-specific benchmark mappings remain outstanding.

## Screenshots and demo
- Screenshot 1: add `docs/screenshots/home.png` after capturing the running application.
- Screenshot 2: add `docs/screenshots/workload.png`.
- Screenshot 3: add `docs/screenshots/results.png`.
- Demo video: TODO — record a walkthrough and replace this line with its public URL.

## Quick start
1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.

## Environment variables
- `GEMINI_API_KEY`: optional; enables server-side plain-English intake. Keep secret.
- `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`: optional until report persistence is configured. Service role key must remain server-only.
- `RESEND_API_KEY`, `REPORT_FROM_EMAIL`: reserved for transactional email integration.
- `NEXT_PUBLIC_APP_URL`: canonical deployed URL.

## Deploy
Import the public Git repository into Vercel, configure environment variables, and deploy. Verify the deployment in a private/incognito browser. Do not publish until required integrations and security controls are complete.

## Decisions
1. **Next.js + TypeScript:** one typed application for UI and server endpoints; trade-off is framework complexity compared with static HTML.
2. **Deterministic cost engine:** math is auditable and testable; quality tiers remain assumptions and need benchmark validation.
3. **Zod validation:** reject malformed AI output rather than calculating from it; adds schema maintenance.
4. **Local storage for draft form:** no account required and survives reloads; data remains browser-local and is not synced.
5. **Optional integrations:** app remains usable when AI/database/email are not configured; save/share features must stay disabled until real services are connected.

## Current status
- Implemented: responsive workload form, multiple lines, local draft persistence, optional AI intake endpoint, deterministic estimates, comparison table, savings chart, schema and cost-engine tests, CI workflow.
- Not yet production complete: email capture and Resend delivery, dynamic Open Graph/Twitter cards, persistent abuse controls and a hard $5/day LLM spend cap, complete task-specific benchmark mappings, Lighthouse verification, screenshots/video, and live deployment. Supabase report save/read code is present in the current patch but must be configured and tested.


## Saving and sharing reports

The calculator can export report JSON locally. To enable **Save & create share link**, configure `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_APP_URL` on the server, then run `supabase/schema.sql` in the Supabase SQL editor. Keep the service-role key server-only; never prefix it with `NEXT_PUBLIC_`. Shared reports are public to anyone with the generated link. Do not include private prompts or personal data in a report because the public URL is not access-controlled.

Models with a zero/unknown price are not eligible for cost estimates. Add a verified provider rate before enabling such a model for calculations.
