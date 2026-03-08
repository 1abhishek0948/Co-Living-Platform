#!/usr/bin/env bash

set -euo pipefail

API_PORT_VALUE="${API_PORT:-4000}"
WEB_PORT_VALUE="${PORT:-10000}"

API_PORT="$API_PORT_VALUE" PORT="$API_PORT_VALUE" pnpm --filter @coliving/api start &
api_pid=$!

cleanup() {
  kill "$api_pid" 2>/dev/null || true
  if [[ -n "${web_pid:-}" ]]; then
    kill "$web_pid" 2>/dev/null || true
  fi
}

trap cleanup EXIT INT TERM

(
  cd apps/web
  PORT="$WEB_PORT_VALUE" pnpm next start -H 0.0.0.0 -p "$WEB_PORT_VALUE"
) &
web_pid=$!

wait -n "$api_pid" "$web_pid"
exit_code=$?

cleanup
wait "$api_pid" 2>/dev/null || true
wait "$web_pid" 2>/dev/null || true

exit "$exit_code"
