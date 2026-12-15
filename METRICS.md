# Metrics

**North Star metric:** Monthly qualified savings reports that lead to a user-consented Meterline conversation. This ties the free tool to its intended lead-generation purpose without optimizing for vanity traffic or daily active users.

**Three input metrics**
1. Qualified report completion rate: completed reports divided by qualified calculator starts.
2. High-savings share: completed reports with more than $1,000/month estimated savings, using transparent assumptions.
3. Consent-to-contact rate: users with high-savings reports who explicitly request follow-up.

**What to instrument first**
Track anonymous session ID, acquisition source, calculator start, workload-line count, provider/model mix, report completion, estimated spend band, savings band, AI intake success/fallback, validation errors and CTA clicks. Do not log raw prompts, email addresses or company names in analytics. Store consent and lead data separately with access controls and retention rules. Add report ID, timestamp and price-catalog version so estimates can be reproduced.

**Change-direction threshold**
After 100 qualified calculator starts, if fewer than 10% complete a report, simplify the intake and improve examples. If more than 60% complete but fewer than 2% request a call, the lead-generation proposition or high-savings threshold may be wrong. If user feedback shows estimates are routinely materially different from invoices, pause growth work and improve pricing fidelity first.

These are initial decision thresholds, not observed performance. Review weekly and segment by acquisition channel and workload type.
