Qitaa — Cloudflare Pages (Advanced Mode)

Files:
- index.html: Arabic mobile-first cart calculator
- _worker.js: attempts to read product data from a SHEIN shared-cart URL and serves the site

Deploy:
1. Create a new Cloudflare Pages project.
2. Upload/deploy the contents of this folder using Pages Direct Upload (or connect a Git repository).
3. Ensure the project uses the Pages Functions/Advanced mode worker entrypoint `_worker.js` and static assets binding `ASSETS` (Cloudflare Pages advanced mode deployment).
4. No KV/database bindings are required.

Important limitation:
SHEIN shared-cart links can redirect to app-only or protected pages. The importer attempts to parse public HTML/JSON-LD, but SHEIN may block server-side access or omit cart contents. In that case the UI provides manual product entry. A fully reliable importer requires an authorized SHEIN integration or a stable public cart endpoint; this project does not bypass login, bot protection, or access controls.

Currency is fixed at 1 USD = 1,550 IQD. Default delivery is 5,000 IQD and can be edited in the order summary.
