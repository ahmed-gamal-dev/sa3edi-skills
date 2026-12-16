D) CODEX TOKEN HABITS
1. Default to low effort; raise only for a task that failed at low.
2. New session per unrelated task; compact long ones (check the exact command name with /help).
3. Give file paths and line ranges in the prompt so Codex does not scan the repo.
4. For big work: plan in a file, then run steps in fresh sessions that read only that file.
5. Keep AGENTS.md short (under about 100 lines); put rare workflows in skills.
6. Ask for subagents only for read-heavy, independent work.
7. Ask for short output ("under 10 lines"); run tests narrowly and show only failures.
8. For one-shot simple jobs: codex exec -m <model> -c model_reasoning_effort="low" "..."
9. Every call re-sends the whole context: fewer calls, fewer MCP servers and tools, shorter AGENTS.md.
10. Noisy command (build, test suite, install): scripts/kb-run.sh -- <command>. Full output goes to a log file; only errors and a short tail come back.
11. Never read lock files, vendored or generated code, raw logs, raw HTML or data exports whole. Grep, then read a line range.
12. Same lookup needed 3 times: turn it into a script; an MCP server only for live connections or cross-session use (references/tool-builder.md).
