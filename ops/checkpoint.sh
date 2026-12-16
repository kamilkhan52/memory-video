#!/bin/bash
# Commit the project's own paths only: this repo and the vault project folder. Usage: ops/checkpoint.sh "message"
set -u
export PATH="/opt/homebrew/bin:/Users/kamil/.local/bin:/usr/local/bin:/usr/bin:/bin"
msg=${1:-"memory-video checkpoint"}
REPO=/Users/kamil/memory-video
VAULT=/Users/kamil/hermes-memories
PROJ=20_Research/Memory_Video
TRAILER=${CHECKPOINT_TRAILER:-"Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"}
cd "$REPO" && git add -A && { git diff --cached --quiet || git commit -q -m "$msg" -m "$TRAILER"; }
cd "$VAULT" || exit 1
git add -- "$PROJ" 2>/dev/null
if ! git diff --cached --quiet -- "$PROJ"; then
  git commit -q -m "Memory video: $msg" -m "$TRAILER" -- "$PROJ"
fi
git pull -q --no-rebase --no-edit 2>&1 | tail -3
git push -q 2>&1 | tail -2
exit 0
