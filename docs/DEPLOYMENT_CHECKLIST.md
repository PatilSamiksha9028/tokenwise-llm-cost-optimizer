# Deployment checklist

- [ ] Verify every model ID is live and every price is official/current.
- [ ] Remove or correct any placeholder model price in `src/lib/models.ts`.
- [ ] Complete benchmark-backed model tiers and task-specific evaluations.
- [ ] Replace in-memory AI limiter with a distributed limiter and provider-side hard daily spend cap below $5.
- [ ] Configure Supabase schema and safe read-only public report endpoint.
- [ ] Strip email/company fields from public report JSON.
- [ ] Add Resend transactional email with verified sender domain.
- [ ] Generate dynamic Open Graph image and Twitter/X card metadata.
- [ ] Add abuse protection to lead and report endpoints.
- [ ] Run tests, typecheck, lint, production build and Lighthouse mobile.
- [ ] Capture 3 real screenshots and record a demo video.
- [ ] Conduct and document 3 real customer conversations.
- [ ] Fill six honest daily build-log entries and create meaningful commits on 5 distinct days.
- [ ] Push to a public GitHub repository and verify in a signed-out browser.
- [ ] Deploy and verify in an incognito browser.
