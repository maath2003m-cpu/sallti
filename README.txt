Qitaa — Standalone Cloudflare Pages project

This is a separate website and is NOT connected to NC STORE.

Files:
- index.html: Arabic mobile-first SHEIN cart calculator.
- _worker.js: Cloudflare Pages Advanced Mode worker; attempts to read public SHEIN shared-cart data.

Currency display: all customer-facing totals are IQD only. USD/IQD base is 1,550. Manual entry supports USD, SAR, BHD, AED, KWD, QAR, OMR, EUR and GBP, converting internally to IQD. Non-USD conversion factors are approximate fixed reference values and should be reviewed/updated by the operator.

Deploy as a NEW Cloudflare Pages project (not NC STORE). Upload/deploy the contents of this folder using Pages Direct Upload or connect a Git repository. Configure the Advanced Mode worker entrypoint and ASSETS binding as required by Cloudflare Pages.

Important: SHEIN may block automated server-side access or omit shared-cart contents. The importer does not bypass login or bot protection. If SHEIN does not expose cart data, use manual entry or cart screenshots.
