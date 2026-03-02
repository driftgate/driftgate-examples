#!/usr/bin/env bash
set -euo pipefail

: "${DRIFTGATE_API_BASE:?DRIFTGATE_API_BASE is required}"
: "${DRIFTGATE_WORKSPACE_ID:?DRIFTGATE_WORKSPACE_ID is required}"

if [[ -z "${DRIFTGATE_API_KEY:-}" && -z "${DRIFTGATE_TOKEN:-}" ]]; then
  echo "DRIFTGATE_API_KEY or DRIFTGATE_TOKEN must be set" >&2
  exit 1
fi

RUN_JSON="$(driftgate execute \
  --agent ci-release-gate \
  --workspace "$DRIFTGATE_WORKSPACE_ID" \
  --policy '{"ref":"release-gate","version":"2026-02"}' \
  --input '{"releaseTag":"'"${GITHUB_SHA:-local}"'"}')"

echo "$RUN_JSON"
EXECUTION_ID="$(echo "$RUN_JSON" | jq -r '.meta.executionId // empty')"
if [[ -z "$EXECUTION_ID" ]]; then
  echo "missing execution id in CLI response" >&2
  exit 1
fi

driftgate execution wait "$EXECUTION_ID" --timeout-ms 60000
