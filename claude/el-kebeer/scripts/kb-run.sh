#!/usr/bin/env bash
# kb-run: run a noisy command, keep the full output on disk, print only what matters.
# Usage: kb-run.sh [-t TAIL_LINES] [-m MAX_MATCHES] [-p REGEX] -- <command> [args...]
# Success prints 1 status line + a short tail. Failure prints matching lines + a tail.
# Read more from the saved log with: grep -n PATTERN <log> | head, or sed -n 'A,Bp' <log>
set -u
tail_n=15; max_m=30
pat='error|fail|fatal|exception|denied|not found|undefined|cannot|unable|panic|traceback'
while [ $# -gt 0 ]; do
  case "$1" in
    -t) tail_n="$2"; shift 2 ;;
    -m) max_m="$2"; shift 2 ;;
    -p) pat="$2"; shift 2 ;;
    --) shift; break ;;
    *) break ;;
  esac
done
if [ $# -eq 0 ]; then
  echo "usage: kb-run.sh [-t N] [-m N] [-p REGEX] -- <command> [args...]" >&2
  exit 64
fi
dir="${KB_LOG_DIR:-${TMPDIR:-/tmp}/kebeer}"
mkdir -p "$dir"
log="$dir/$(date +%H%M%S)-$$.log"
"$@" >"$log" 2>&1
code=$?
lines=$(wc -l <"$log" | tr -d ' ')
echo "[kb-run] exit=$code lines=$lines log=$log"
# Cut very long lines so one minified blob cannot flood the context.
trim() { cut -c1-300; }
if [ "$code" -eq 0 ]; then
  tail -n 5 "$log" | trim
else
  hits=$(grep -inE "$pat" "$log" | head -n "$max_m")
  if [ -n "$hits" ]; then
    echo "--- matches (first $max_m) ---"
    printf '%s\n' "$hits" | trim
  fi
  echo "--- last $tail_n lines ---"
  tail -n "$tail_n" "$log" | trim
fi
exit "$code"
