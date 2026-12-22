Qitaa — Standalone Cloudflare Pages project

This is a separate website and is NOT connected to NC STORE.

Files:
- index.html: Arabic mobile-first SHEIN cart calculator.
- _worker.js: Cloudflare Pages Advanced Mode worker. Uses Cloudflare Browser Rendering when configured, then parses publicly exposed page data. A basic fetch fallback remains available.

IMPORTANT: To enable JavaScript-rendered page reading, configure Cloudflare Browser Rendering for the same account and create these Worker/Pages secrets or environment variables:
- CF_ACCOUNT_ID = your Cloudflare account ID
- CF_API_TOKEN = an API token with the required Browser Rendering permission

Do not place the API token in index.html or publish it in a repository. Add it under Pages > Settings > Variables and Secrets, then redeploy. Confirm the Browser Rendering product is enabled for the account and that its usage/plan is acceptable.

Browser Rendering executes page JavaScript; it does not bypass SHEIN login, CAPTCHA, bot checks, or private-cart access controls. A shared link must expose the cart contents without requiring a private logged-in session. If SHEIN does not expose product data to the shared page, automatic import cannot be guaranteed by this site alone.

Currency display: customer-facing totals are IQD only. USD/IQD base is 1,550. Manual entry supports USD, SAR, BHD, AED, KWD, QAR, OMR, EUR and GBP. Fixed reference conversion factors are approximate and should be reviewed/updated by the operator.

Deploy as a NEW Cloudflare Pages project (not NC STORE). Upload/deploy the contents of this folder using Pages Direct Upload or connect a Git repository. Configure the Advanced Mode worker entrypoint and ASSETS binding as required by Cloudflare Pages.
