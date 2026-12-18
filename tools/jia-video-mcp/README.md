# JIA Video MCP

Private ChatGPT/Codex tools for Meta Muse Video 2. The live server is a separate private Sites project, not the JiaAED public website. No customer data, API keys, or job prompts belong in the public GitHub repository.

## Setup
- Create a Meta Model API project/key at https://dev.meta.ai/ and confirm billing and model access.
- Set `META_MODEL_API_KEY` as a secret in the private site's environment configuration; never paste the key into chat or commit it.
- Set `VIDEO_MONTHLY_BUDGET_USD` to an approved positive USD cap and `VIDEO_GENERATION_ENABLED=true`; redeploy. Until configured, paid generation fails closed.
- Install the existing private JIA Video MCP plugin in ChatGPT, select it, call connection status, then request a price estimate. Explicitly approve each quote before generating. A mock test does not validate Meta account access.

## Tools
- video_connection_status — read configuration (no real API call)
- estimate_video — 15-minute quote for new clip, edit or continue a completed JIA job
- generate_video — single-use quote, exact approval, atomic month cap reservation
- video_status — poll after 15 seconds and get authenticated MP4 download
- list_video_jobs — list only your own quotes/jobs
- get_video_budget — conservative company-wide reservation ledger, Bangkok month
- archive_video — save completed clip in private R2 storage, no publication

The API charges $0.08 per output second and $0.08 per input video second; provided image/audio references are included per Meta docs. Only previously completed JIA jobs can be video inputs, thereby estimating their durations from stored data. A single request may render 4–30 seconds at 720p. Reference images/audio use authorized public HTTPS URLs. External video imports and file uploads are deferred.

## Safety and operations
No job is submitted before the quote is explicitly approved; no automatic provider retry. Ambiguous provider submissions and failed jobs keep their estimated reservation to avoid excess spend. Reconcile costs against Meta's dashboard, then implement an audited administrator adjustment rather than editing records casually. The cap is an internal conservative reservation limit, not a provider invoice or limit on other Meta API consumers. Use a separate Meta project/API key and provider-side spending limit if available.

Site authentication provides user identity; database records and downloads are scoped to the owner. Keep the Site private. Never attach patient identifiers or other sensitive media. Human review is required on clinical and advertising content. No external publishing integrations are included; archive is private storage, not YouTube upload. Video availability at Meta expires after 30 days; request archive before expiration.

## Development
Node 24+: `npm test` (Node SQLite + mocked provider); `npm run build && npm run validate`.
Migrations: `drizzle/0000_video_jobs.sql`. Site host uses logical DB and BUCKET bindings.
The deployment is separate from the JiaAED application; do not change its DNS, root dependencies or runtime.
Meta API docs: https://dev.meta.ai/docs/muse-video
Pricing: https://dev.meta.ai/docs/pricing-rate-limits
