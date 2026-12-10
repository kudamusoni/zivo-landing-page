
## Isolated container staging

Use `docker/Dockerfile.staging` or the manual `staging-image.yml` build workflow. Supply `PUBLIC_DASHBOARD_URL` and `PUBLIC_WIDGET_URL` at container runtime; they override Vite/default links without rebuilding. URLs are public configuration, never secrets. `node --test docker/runtime-config.test.mjs` checks safe generation. The existing Dockerfile remains available. Shared Compose and operations documentation live in the sibling API repository's `deploy/` directory.

All demo booking buttons use the same public Google Calendar URL by default. Override it with `PUBLIC_DEMO_CONTACT_URL` in the staging container or `VITE_DEMO_CONTACT_URL` at build time. The product demo remains available as a text link.

The Zivo Pro price and subscription terms are public in both build modes. `VITE_SELF_SERVE_ENABLED` defaults to `false` and controls only the purchase link. The API separately enforces `BILLING_SELF_SERVE_ENABLED`. When purchasing is off, booking is the primary pricing action.
