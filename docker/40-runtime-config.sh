#!/bin/sh
set -eu
case "${ZIVO_RUNTIME_TARGET:-}" in
  dashboard) : "${PUBLIC_API_URL:?Set PUBLIC_API_URL}" "${PUBLIC_WIDGET_URL:?Set PUBLIC_WIDGET_URL}" ;;
  widget) : "${PUBLIC_API_URL:?Set PUBLIC_API_URL}" ;;
  landing) : "${PUBLIC_DASHBOARD_URL:?Set PUBLIC_DASHBOARD_URL}" "${PUBLIC_WIDGET_URL:?Set PUBLIC_WIDGET_URL}" ;;
esac
# Public URLs only. Reject JS injection, credentials, queries and fragments.
for value in "${PUBLIC_API_URL:-}" "${PUBLIC_WIDGET_URL:-}" "${PUBLIC_DASHBOARD_URL:-}" "${PUBLIC_DEMO_CONTACT_URL:-}"; do
  [ -z "$value" ] && continue
  printf '%s' "$value" | grep -Eq '^https?://[a-zA-Z0-9.-]+(:[0-9]+)?(/[-a-zA-Z0-9._/]*)?$' || {
    echo 'Invalid public runtime URL' >&2; exit 1;
  }
done
printf 'window.__ZIVO_CONFIG__={"apiUrl":"%s","widgetUrl":"%s","dashboardUrl":"%s","demoContactUrl":"%s"};\n' \
  "${PUBLIC_API_URL:-}" "${PUBLIC_WIDGET_URL:-}" "${PUBLIC_DASHBOARD_URL:-}" "${PUBLIC_DEMO_CONTACT_URL:-}" \
  > "${ZIVO_HTML_ROOT:-/usr/share/nginx/html}/runtime-config.js"
