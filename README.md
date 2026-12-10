
## Isolated container staging

Use `docker/Dockerfile.staging` or the manual `staging-image.yml` build workflow. Supply `PUBLIC_DASHBOARD_URL` and `PUBLIC_WIDGET_URL` at container runtime; they override Vite/default links without rebuilding. URLs are public configuration, never secrets. `node --test docker/runtime-config.test.mjs` checks safe generation. The existing Dockerfile remains available. Shared Compose and operations documentation live in the sibling API repository's `deploy/` directory.

Set `PUBLIC_DEMO_CONTACT_URL` in the staging container or `VITE_DEMO_CONTACT_URL` at build time to show **Book a demo**. Use an approved public HTTP(S) booking or contact page. The product demo remains available separately.

The Zivo Pro price and subscription terms are public in both build modes. `VITE_SELF_SERVE_ENABLED` defaults to `false` and controls only the purchase link. The API separately enforces `BILLING_SELF_SERVE_ENABLED`. Pricing uses the configured booking or contact page, with the existing product demo as the fallback.
