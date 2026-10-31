
## Isolated container staging

Use `docker/Dockerfile.staging` or the manual `staging-image.yml` build workflow. Supply `PUBLIC_DASHBOARD_URL` and `PUBLIC_WIDGET_URL` at container runtime; they override Vite/default links without rebuilding. URLs are public configuration, never secrets. `node --test docker/runtime-config.test.mjs` checks safe generation. The existing Dockerfile remains available. Shared Compose and operations documentation live in the sibling API repository's `deploy/` directory.
