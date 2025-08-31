#!/usr/bin/env bash
set -euo pipefail

# Βοηθητικό script για γρήγορα commits/pushes

git add -A
read -rp "Μήνυμα commit: " msg
if [ -z "${msg}" ]; then
  echo "Το μήνυμα commit δεν μπορεί να είναι κενό." >&2
  exit 1
fi

git commit -m "$msg" || true
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)

echo "Push στο branch: ${CURRENT_BRANCH}"
git push origin "$CURRENT_BRANCH"
