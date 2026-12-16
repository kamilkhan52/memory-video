#!/bin/bash
# Stop the memory-video project: write PAUSE (no auto-resume) and end the running session.
#   ops/stop_now.sh             stop now
#   ops/stop_now.sh --no-pause  end the running session only
ST=/Users/kamil/memory-video/ops/state
LOG=/Users/kamil/Library/Logs/memory-video/watchdog.log
if [ "${1:-}" != --no-pause ]; then echo "Paused $(date '+%F %T %Z') by ops/stop_now.sh; no auto-resume." > "$ST/PAUSE"; fi
saved=$(cd "$ST" && for f in codex_backoff_until claude_backoff_until consecutive_fast_fails; do echo "$f=$(cat $f 2>/dev/null)"; done)
killtree() { local p=$1 c; for c in $(pgrep -P "$p"); do killtree "$c"; done; kill -TERM "$p" 2>/dev/null; }
[ -f "$ST/worker.pid" ] && for c in $(pgrep -P "$(cat "$ST/worker.pid")"); do killtree "$c"; done
sleep 15
for kv in $saved; do f=${kv%%=*}; v=${kv#*=}; if [ -n "$v" ]; then echo "$v" > "${ST:?}/${f:?}"; else rm -f "${ST:?}/${f:?}"; fi; done
echo "$(date '+%F %T') stop_now: session ended${1:+ ($1)}; back-off state restored" >> "$LOG"
