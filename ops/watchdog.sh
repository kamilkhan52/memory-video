#!/bin/bash
# Memory-video autonomy watchdog. Run by launchd every 10 minutes and at login
# (~/Library/LaunchAgents/com.kamil.memoryvideo.watchdog.plist). One lane, one worker session at a time, Claude only,
# around the clock (Kamil 2026-12-15). Backs off on usage limits (shared with the decode chassis project) and resumes
# after the reset. Stops starting sessions when ops/state/DONE exists or the Mac has < 3 GB disk free.
# Kill switch: touch ~/memory-video/ops/state/PAUSE   (remove it to resume; or put "resume_at=<epoch>" in it).
set -u
export PATH="/opt/homebrew/bin:/opt/homebrew/sbin:/Users/kamil/.local/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export HOME=/Users/kamil
REPO=/Users/kamil/memory-video
ST=/Users/kamil/memory-video/ops/state
LOG=/Users/kamil/Library/Logs/memory-video/watchdog.log
mkdir -p "$ST" "$(dirname "$LOG")"
now=$(date +%s)
log() { echo "$(date '+%F %T') $*" >> "$LOG"; }
killtree() { local p=$1 sig=$2 c; for c in $(pgrep -P "$p"); do killtree "$c" "$sig"; done; kill -"$sig" "$p" 2>/dev/null; }

if ! mkdir "$ST/watchdog.lock" 2>/dev/null; then
  if [ $(( now - $(stat -f %m "$ST/watchdog.lock" 2>/dev/null || echo $now) )) -gt 900 ]; then
    rmdir "$ST/watchdog.lock" 2>/dev/null; mkdir "$ST/watchdog.lock" 2>/dev/null || exit 0
  else exit 0; fi
fi
trap 'rmdir "/Users/kamil/memory-video/ops/state/watchdog.lock" 2>/dev/null' EXIT
echo "$now" > "$ST/watchdog_last_run"

if [ -f "$ST/PAUSE" ]; then
  ra=$(sed -n 's/^resume_at=\([0-9][0-9]*\).*/\1/p' "$ST/PAUSE" | head -1)
  if [ -n "$ra" ] && [ "$now" -ge "$ra" ]; then
    mv "$ST/PAUSE" "$ST/PAUSE.resumed_$now"; log "auto-resumed: PAUSE resume_at=$ra reached"
  else
    log "paused (ops/state/PAUSE present${ra:+; resumes at $(date -r "$ra" '+%F %T')})"; exit 0
  fi
fi
[ -f "$ST/DONE" ] && { log "done (ops/state/DONE present); not starting sessions"; exit 0; }
HARD_CAP=${HARD_CAP:-21600}

worker_alive() {
  local pf=/Users/kamil/memory-video/ops/state/worker.pid pid started age
  [ -f "$pf" ] || return 1
  pid=$(cat "$pf"); started=$(cat /Users/kamil/memory-video/ops/state/worker.started 2>/dev/null || echo $now)
  if kill -0 "$pid" 2>/dev/null && ps -p "$pid" -o command= | grep -q "memory-video/ops/run_worker.sh"; then
    age=$(( now - started ))
    if [ $age -gt $HARD_CAP ]; then
      log "worker $pid exceeded hard cap ($age s): terminating"
      killtree "$pid" TERM; sleep 20; killtree "$pid" KILL
      echo "$(date '+%F %T')	hard-cap-kill	$age" >> "$ST/sessions.tsv"
      rm -f /Users/kamil/memory-video/ops/state/worker.pid; return 1
    fi
    return 0
  fi
  rm -f /Users/kamil/memory-video/ops/state/worker.pid; return 1
}
worker_alive && exit 0

# disk guard (the Mac's disk is nearly full)
free_kb=$(df -k "$HOME" | awk 'NR==2{print $4}')
if [ "$free_kb" -lt 3145728 ]; then log "disk guard: only $((free_kb/1024)) MB free; not starting a session"; exit 0; fi

# back-off after rapid failures (10, 20, 40, 80, 160 min)
fails=$(cat "$ST/consecutive_fast_fails" 2>/dev/null || echo 0); last_end=$(cat "$ST/last_end" 2>/dev/null || echo 0)
if [ "$fails" -gt 0 ]; then
  wait_s=$(( 600 * (1 << (fails > 4 ? 4 : fails - 1)) ))
  [ $(( now - last_end )) -lt $wait_s ] && { log "backing off after $fails fast failures"; exit 0; }
fi
claude_until=$(cat "$ST/claude_backoff_until" 2>/dev/null || echo 0)
if [ -f "$ST/claude_auth_broken" ] && [ $(( now - $(stat -f %m "$ST/claude_auth_broken") )) -gt 21600 ]; then
  rm -f /Users/kamil/memory-video/ops/state/claude_auth_broken; log "retrying Claude after auth-broken period"
fi
[ -f "$ST/claude_auth_broken" ] && { log "Claude sign-in broken; waiting"; exit 0; }
[ "$now" -lt "$claude_until" ] && { log "Claude usage limit; waiting until $(date -r "$claude_until" '+%F %T')"; exit 0; }

log "starting worker"
nohup /bin/bash "$REPO/ops/run_worker.sh" >> "$LOG" 2>&1 < /dev/null &
echo $! > "$ST/worker.pid"; echo "$now" > "$ST/worker.started"
exit 0
