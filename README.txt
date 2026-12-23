Qitaa — Cloudflare Pages project (fixed build)

Files to deploy: index.html and _worker.js at the ROOT of the Pages upload.

Fixes in this build:
- Uses the current Browser Run REST endpoint: /browser-run/content.
- Uses the supported waitUntil value networkidle2 (networkidle is not a supported value).

Cloudflare setup:
1. Open Workers & Pages, then select the Qitaa Pages project.
2. Open Settings > Variables and Secrets.
3. Add these as encrypted secrets (not as public variables):
   CF_ACCOUNT_ID = your Cloudflare account ID
   CF_API_TOKEN = an API token with Browser Run - Edit permission (also known as Browser Rendering - Edit).
4. Confirm Browser Run / Browser Rendering is available for the account, then save and redeploy.
5. Keep _worker.js in the project root and ensure Pages Advanced Mode / ASSETS binding is configured for this project.

Security and limitations:
- Never put CF_API_TOKEN in index.html or publish it in a public repository.
- Browser Run executes page JavaScript but does not bypass SHEIN login, CAPTCHA, bot checks, or private-cart access controls.
- A shared SHEIN link must expose product data without requiring the visitor's private logged-in session. If SHEIN does not expose the cart contents, automatic import cannot be guaranteed.
- Customer-facing totals are IQD. The USD/IQD base rate is 1,550 and other currency factors are approximate; review them periodically.

This is a standalone Qitaa project and is not connected to NC STORE.
