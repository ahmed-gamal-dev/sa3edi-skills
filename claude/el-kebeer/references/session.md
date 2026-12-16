# Session, context and measuring (Claude Code)

## Where the tokens really go
Every API call re-sends the whole context: system prompt, tool definitions, CLAUDE.md, and all history so far. So:

    cost of a session ≈ (number of calls) × (context size) + output

Tool output is usually the smaller part. The levers, biggest first:
1. Fewer calls: batch independent tool calls into one turn; combine shell commands with `&&`; do not poll.
2. Smaller fixed context: fewer MCP servers and tools, a short CLAUDE.md.
3. Smaller growing context: filtered tool output, no re-reads, `/clear` between tasks.
4. Cheaper model for the work that does not need the top one.
5. Shorter output: output tokens cost several times more than input.

## Things only the user can do (tell them once, briefly, when relevant)
- `/context` shows what fills the context. If MCP tools or memory files are a large share, that is paid on every call.
- `/mcp`: disable servers not needed for this project. Design, video, social or docs servers have no place in a coding session.
- `/clear` when the topic changes. `/compact <what to keep>` when the same task must continue in a long session.
- `/model`: use a mid-tier model for daily work and switch to the top model only for the hard part. The main model's price multiplies everything in this list.
- Keep CLAUDE.md under ~100 lines. Move rare workflows to skills, which load only when used.
- A long pause mid-task can let the prompt cache expire; the next call then pays full price for the whole context. Finish the step or `/clear` before a break.
- Command names differ between versions; `/help` lists the current ones.

## Things you do without being asked
- Plan in a file for big jobs, then work step by step; after `/clear` only the plan file is re-read.
- Put the durable facts you discovered (paths, commands, decisions) in that file, not in the chat.
- Do not paste back code you just wrote; give the path and line.
- No screenshots or images unless the question is visual. PDFs by page range.

## Optional guard hook
`scripts/guard-read.mjs` blocks whole-file reads of vendored, generated and log files (a read with a line range still passes). To enable, add to `.claude/settings.json` or `~/.claude/settings.json`, adjusting the path to where the skill is installed:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Read",
        "hooks": [{ "type": "command", "command": "node ~/.claude/skills/el-kebeer/scripts/guard-read.mjs" }]
      }
    ]
  }
}
```

Ask the user before editing their settings.

## Measuring
`node scripts/kb-usage.mjs` prints, for the newest session of the current project: calls, input, cache writes, cache reads, output per model, and the biggest tool results. Pass a transcript path to pick another session.

To compare before/after honestly:
1. Pick a task that can be repeated (same repo state, same request).
2. Run it once the old way and once the new way, each in a fresh session.
3. Compare `weighted` on the same model, and the number of calls.
4. For plan limits, read the percentage in `/usage` before and after each run. The script cannot compute plan percentages.

Run it when the user asks where the tokens went. Fix the top offenders first: the biggest tool results and the number of calls.
