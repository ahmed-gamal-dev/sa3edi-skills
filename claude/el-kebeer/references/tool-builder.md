# Building a tool or an MCP server to save tokens

A tool saves tokens when it moves the filtering out of the context: the raw data stays on disk or behind an API, and only the answer comes back. Building one also costs tokens, so climb this ladder and stop at the first rung that works.

1. A flag that already exists (`--tail`, `--filter`, `--query`, `--compact`, `-q`). See the domain reference.
2. A pipe: `| grep`, `| jq`, `| tail`, `| sort | uniq -c`, or `scripts/kb-run.sh -- <cmd>`.
3. A script saved in the project (e.g. `tools/last-error.sh`). Use when the same pipe has been needed 3 times, or the user says the job is recurring. Costs nothing until it is called.
4. An MCP server. Use only when at least one is true:
   - it needs a live connection or auth (database, paid API, cluster),
   - it needs structured arguments the model will vary a lot,
   - several people or several sessions will use it,
   - the same script would otherwise be called dozens of times per session.

Why not always MCP: every tool definition (name, description, schema) is carried in the context. Ten chatty tools can cost more per turn than they save. A script on disk costs zero until used.

## Before building
- Check whether a tool already exists: the project's `.mcp.json`, installed servers, an official CLI. Do not rebuild Laravel Boost, `gh`, `kubectl`, etc.
- Say in one line what you will build and why, and ask before: installing packages, touching credentials, or anything that writes to a real system.
- Default to read-only tools. A tool that changes data needs an explicit request from the user.

## Design rules (these are what make it cheap)
- At most 5 tools. One line of description each. Few parameters.
- Return the answer, not the data: counts, top-N, the matching lines, a delta. Never a raw dump.
- Hard cap on every result (the template caps at 4000 characters) and say when it truncated.
- Big results go to a file; return the path and a 5-line summary.
- Cache paid or slow calls on disk, keyed by the arguments and the date.
- Compact text beats pretty JSON for results. No decoration, no repeated keys.
- Secrets only from environment variables. Never in the file, never in arguments, never in output or in Git.

## Build it
1. Copy `scripts/mcp-template.mjs` into the project (e.g. `tools/mcp/server.mjs`). It is one file, Node 18+, no dependencies.
2. Replace the example tools in `TOOLS` with yours. Each tool is `{ name, description, inputSchema, run(args) }` and returns a string.
3. Test it without the agent:
   ```sh
   printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' \
     '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"<tool>","arguments":{}}}' \
     | node tools/mcp/server.mjs
   ```
4. Register it:
   - Claude Code, for this project: `claude mcp add --scope project <name> -- node tools/mcp/server.mjs` (writes `.mcp.json`; the user approves it on next start).
   - Codex: `codex mcp add <name> -- node tools/mcp/server.mjs`, or a `[mcp_servers.<name>]` block with `command` and `args` in `~/.codex/config.toml`.
   Command names can change between versions; check `claude mcp --help` or `codex mcp --help` if one fails.
5. The server is available from the next session. In the current session, keep using the script form.
6. Add one line to the project's `CLAUDE.md`/`AGENTS.md`: "For X use the `<tool>` tool, not raw commands."

A project that has no Node: write the same thing as a plain script in the project's language (PHP, Dart, Python, Bash) and stay on rung 3.

## Check that it paid off
Measure a typical task before and after (see `session.md`). Remove the tool if it is not used or does not reduce the numbers.
