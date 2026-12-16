#!/usr/bin/env bash
# Checks the El Kebeer scripts and that the files shared by the Claude and Codex copies match.
# Run from the repository root: bash tests/run.sh   (needs bash and Node 18+)
set -u
cd "$(dirname "$0")/.."
C=claude/el-kebeer; X=codex/el-kebeer
tmp=$(mktemp -d); export KB_LOG_DIR="$tmp/logs"
pass=0; fail=0
ok() { if [ "$2" = "$3" ]; then pass=$((pass+1)); else fail=$((fail+1)); echo "FAIL: $1 (expected '$3', got '$2')"; fi; }
has() { if printf '%s' "$2" | grep -q -- "$3"; then pass=$((pass+1)); else fail=$((fail+1)); echo "FAIL: $1 (missing '$3')"; fi; }

# shared files must be identical in both copies
for f in references/laravel.md references/flutter.md references/devops.md references/seo.md references/tool-builder.md scripts/kb-run.sh scripts/mcp-template.mjs; do
  cmp -s "$C/$f" "$X/$f"; ok "in sync: $f" "$?" 0
done
# every file SKILL.md points at exists
for d in "$C" "$X"; do
  for f in $(grep -oE '`(references|scripts)/[^` ]+`|`TOKEN-HABITS.md`' "$d/SKILL.md" | tr -d '`' | sort -u); do
    [ -f "$d/$f" ]; ok "$d/SKILL.md -> $f exists" "$?" 0
  done
done

# kb-run
out=$(bash $C/scripts/kb-run.sh -- seq 1 500); ok "kb-run success exit" "$?" 0
ok "kb-run success output is short" "$(printf '%s\n' "$out" | wc -l | tr -d ' ')" 6
out=$(bash $C/scripts/kb-run.sh -t 3 -- bash -c 'seq 1 200; echo "ERROR: db refused"; seq 1 50; exit 3'); ok "kb-run keeps exit code" "$?" 3
has "kb-run shows the error line" "$out" "201:ERROR: db refused"
ok "kb-run failure output is short" "$(printf '%s\n' "$out" | wc -l | tr -d ' ')" 7
bash $C/scripts/kb-run.sh >/dev/null 2>&1; ok "kb-run without a command" "$?" 64

# guard-read
g() { printf '%s' "$1" | node $C/scripts/guard-read.mjs 2>/dev/null; echo $?; }
ok "guard blocks vendor whole read" "$(g '{"tool_name":"Read","tool_input":{"file_path":"/p/vendor/a/b.php"}}')" 2
ok "guard blocks lock file" "$(g '{"tool_name":"Read","tool_input":{"file_path":"/p/pubspec.lock"}}')" 2
ok "guard blocks generated dart" "$(g '{"tool_name":"Read","tool_input":{"file_path":"/p/lib/user.g.dart"}}')" 2
ok "guard allows ranged read" "$(g '{"tool_name":"Read","tool_input":{"file_path":"/p/vendor/a/b.php","limit":40}}')" 0
ok "guard allows source file" "$(g '{"tool_name":"Read","tool_input":{"file_path":"/p/app/Models/User.php"}}')" 0
ok "guard ignores other tools" "$(g '{"tool_name":"Bash","tool_input":{"command":"ls vendor/"}}')" 0
ok "guard survives bad input" "$(g 'not json')" 0

# mcp-template
printf '2026-01-01 10:00:01 ERROR db timeout id 55\n2026-01-01 10:00:02 INFO ok\n2026-01-01 10:00:03 ERROR db timeout id 77\n' >"$tmp/a.log"
out=$(printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18"}}' \
  '{"jsonrpc":"2.0","method":"notifications/initialized"}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \
  "{\"jsonrpc\":\"2.0\",\"id\":3,\"method\":\"tools/call\",\"params\":{\"name\":\"log_summary\",\"arguments\":{\"path\":\"$tmp/a.log\"}}}" \
  '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"nope"}}' \
  "{\"jsonrpc\":\"2.0\",\"id\":5,\"method\":\"tools/call\",\"params\":{\"name\":\"log_summary\",\"arguments\":{\"path\":\"$tmp/missing.log\"}}}" \
  | node $C/scripts/mcp-template.mjs)
has "mcp initialize" "$out" '"protocolVersion":"2025-06-18"'
has "mcp lists tools" "$out" '"name":"log_summary"'
has "mcp groups log lines" "$out" '2x ERROR db timeout id N'
has "mcp unknown tool is an error" "$out" 'unknown tool: nope'
has "mcp tool failure is reported" "$out" '"isError":true'
ok "mcp answers each request once" "$(printf '%s\n' "$out" | wc -l | tr -d ' ')" 5

# kb-usage
cat >"$tmp/t.jsonl" <<'J'
{"type":"user","message":{"role":"user","content":"hi"}}
{"type":"assistant","message":{"id":"m1","model":"model-a","usage":{"input_tokens":10,"cache_creation_input_tokens":100,"cache_read_input_tokens":1000,"output_tokens":20},"content":[{"type":"tool_use","id":"t1","name":"Bash","input":{"command":"cat big.log"}}]}}
{"type":"assistant","message":{"id":"m1","model":"model-a","usage":{"input_tokens":10,"cache_creation_input_tokens":100,"cache_read_input_tokens":1000,"output_tokens":20},"content":[]}}
{"type":"user","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"t1","content":"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"}]}}
J
out=$(node $C/scripts/kb-usage.mjs "$tmp/t.jsonl")
has "usage counts a split response once" "$out" 'model-a | 1 | 10 | 100 | 1.0k | 20 | 335'
has "usage names the biggest tool result" "$out" '~10 tok  Bash cat big.log'
has "usage counts user turns" "$out" 'user turns: 1'

rm -rf "$tmp"
echo "passed=$pass failed=$fail"
[ "$fail" -eq 0 ]
