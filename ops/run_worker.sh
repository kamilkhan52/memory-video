#!/bin/bash
# Runs ONE worker session of the memory-video project (Claude only), then classifies how it ended.
set -u
export PATH="/opt/homebrew/bin:/opt/homebrew/sbin:/Users/kamil/.local/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export HOME=/Users/kamil
REPO=/Users/kamil/memory-video
ST=/Users/kamil/memory-video/ops/state
LOGDIR=/Users/kamil/Library/Logs/memory-video
mkdir -p "$LOGDIR" "$ST"
ts=$(date +%Y%m%d-%H%M%S)
SESS=$ST/sessions.tsv; FF=$ST/consecutive_fast_fails
start=$(date +%s)
SESSION_CAP=${SESSION_CAP:-20400}   # 5 h 40 min; watchdog hard cap is 6 h
MODEL=claude-opus-5-5
if grep -qi fable "$ST/next_model" 2>/dev/null; then MODEL=claude-fable-5-2; rm -f /Users/kamil/memory-video/ops/state/next_model; fi
slog="$LOGDIR/session_${ts}.log"
free_mb=$(( $(df -k "$HOME" | awk 'NR==2{print $4}') / 1024 ))
{
  echo "# Session context (written by ops/run_worker.sh — do not edit)"
  echo "- Session start: $(date '+%F %T %Z')   model: $MODEL   session cap: $(( SESSION_CAP / 60 )) min"
  echo "- Mac disk free: ${free_mb} MB (keep ≥ 3 GB; no large installs or downloads on the Mac)"
  echo "- Decode chassis project running now: $([ -f /Users/kamil/decode-chassis/ops/state/worker.pid ] && echo yes || echo no) (shares the usage limits)"
  echo "- Milestone page URL: $(cat "$ST/page_url" 2>/dev/null || echo 'not yet published')"
  echo "- Last 8 sessions (start, outcome, seconds, model):"
  tail -8 "$SESS" 2>/dev/null | sed 's/^/    /'
  echo "- Session log file: $slog"
} > "$ST/session_context.md"
prompt="$(cat "$REPO/ops/resume_prompt.md")

$(cat "$ST/session_context.md")"

cd "$REPO" || exit 1
TOKF=/Users/kamil/.config/decode-chassis/claude_oauth_token     # same account token as the decode chassis
[ -s "$TOKF" ] && export CLAUDE_CODE_OAUTH_TOKEN="$(cat "$TOKF")"
export CLAUDE_CODE_ENTRYPOINT=t3-code    # offers the Artifact tool headless (milestone page)
[ "$MODEL" = claude-fable-5-2 ] && export CHECKPOINT_TRAILER="Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
perl -e 'alarm shift; exec @ARGV' "$SESSION_CAP" \
  claude --dangerously-skip-permissions -p "$prompt" --model "$MODEL" --output-format stream-json --verbose > "$slog" 2>&1
rc=$?
end=$(date +%s); dur=$(( end - start )); echo "$end" > "$ST/last_end"
tailtxt=$(tail -c 4000 "$slog")
outcome=ok; errored=0
[ $rc -ne 0 ] && errored=1
res=$(grep '"type":"result"' "$slog" | tail -1)
printf '%s' "$res" | grep -q '"is_error":true' && errored=1
[ -z "$res" ] && errored=1
lc=$(printf '%s' "${res:-$tailtxt}" | tr 'A-Z' 'a-z')
if [ $errored -eq 0 ]; then :
elif printf '%s' "$lc" | grep -Eq "usage limit|hit your limit|limit reached|weekly limit|rate.limit|quota|too many requests|429"; then
  outcome=limit
  reset=$(printf '%s' "$tailtxt" | grep -Eo '\|[0-9]{10}' | tail -1 | tr -d '|')
  if [ -z "$reset" ] || [ "$reset" -le "$end" ]; then
    # "resets 2:30pm" or "resets Dec 15 at 3am" -> that clock time
    reset=$(printf '%s' "$tailtxt" | /usr/bin/python3 -c '
import re, sys, datetime as dt
t = sys.stdin.read()
m = re.findall(r"resets?\s+(?:([A-Z][a-z]{2}) (\d{1,2}) at\s+)?(\d{1,2})(?::(\d{2}))?\s*([ap]m)", t, re.I)
if m:
    mon, day, h, mi, ap = m[-1]; h = int(h) % 12 + (12 if ap.lower() == "pm" else 0)
    now = dt.datetime.now(); x = now.replace(hour=h, minute=int(mi or 0), second=0, microsecond=0)
    if mon and day:
        x = x.replace(month=dt.datetime.strptime(mon, "%b").month, day=int(day))
        if x < now - dt.timedelta(days=200): x = x.replace(year=x.year + 1)
    elif x <= now: x += dt.timedelta(days=1)
    print(int(x.timestamp()))' 2>/dev/null)
    { [ -z "$reset" ] || [ "$reset" -le "$end" ]; } && reset=$(( end + 3600 ))
  fi
  echo "$reset" > "$ST/claude_backoff_until"
elif printf '%s' "$lc" | grep -Eq "/login|please log in|not logged in|authentication|oauth token|401|unauthori[sz]ed|sign-in (has )?expired"; then
  outcome=auth; touch "$ST/claude_auth_broken"
elif [ $rc -eq 142 ] || [ $rc -eq 14 ]; then
  outcome=timecap
fi
if [ "$outcome" = ok ] || [ "$outcome" = timecap ]; then
  if [ $dur -lt 180 ]; then outcome="fastfail(rc=$rc)"; echo $(( $(cat "$FF" 2>/dev/null || echo 0) + 1 )) > "$FF"
  else echo 0 > "$FF"; rm -f /Users/kamil/memory-video/ops/state/claude_auth_broken; fi
fi
printf '%s\t%s\t%s\t%s\n' "$(date -r "$start" '+%F %T')" "$outcome" "$dur" "$MODEL" >> "$SESS"
echo "$(date '+%F %T') worker ended: $outcome after ${dur}s (rc=$rc, $MODEL) log=$slog"
/bin/bash "$REPO/ops/checkpoint.sh" "auto-checkpoint after session ($outcome)" >/dev/null 2>&1 || true
rm -f /Users/kamil/memory-video/ops/state/worker.pid
if [ "$outcome" = ok ] || [ "$outcome" = timecap ]; then sleep 30; /bin/bash "$REPO/ops/watchdog.sh"; fi
