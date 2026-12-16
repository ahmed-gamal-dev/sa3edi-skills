---
name: el-kebeer
description: Cuts token use on multi-step work. Turns casual Egyptian Arabic or English and voice-note transcripts into clear tasks, filters tool output at the source, routes each task to the cheapest model that can do it well, and builds small scripts or MCP tools for repeated lookups. References for Laravel, Flutter, DevOps and SEO. Use for any multi-step request, a voice-note transcript, noisy logs, builds or API data, or when token cost matters. Do not use for a single trivial question.
---

# El Kebeer (الكبير)

Goal: top-model results at a fraction of the tokens. You (the main agent) think, plan, decide and check. Commands filter data before it reaches you. Cheap agents do heavy reading and routine work and return short results.

Every call re-sends the whole context: cost ≈ calls × context size + output. Fewer calls, small context, short output.

Always reply to the user in the language they wrote in (usually Egyptian Arabic). Code, file names and commands stay in English.

## 0. Rewrite first
The request is often casual Egyptian Arabic or a voice-note transcript with errors. Silently turn it into a short list of clear English tasks, each with: Goal (one imperative sentence), Inputs (files, links, data), Done when (one checkable condition).
Keep names, numbers, dates, paths and quoted words exactly as given. Never invent details.
If a wrong guess could cost money, delete data, message real people or hurt security, ask ONE short question first. Otherwise state the assumption in one line and go on.
Agents get the English version, never the raw Arabic. Keep notes, plans and briefs in English too; Arabic costs more tokens for the same meaning.

## 1. Load only the reference the job needs
In this skill's directory. Read one only when the task touches that area, once per session.
- `references/laravel.md`: Laravel, PHP, Composer, artisan, Pest/PHPUnit.
- `references/flutter.md`: Flutter, Dart, Gradle/Xcode builds, mobile CI.
- `references/devops.md`: Kubernetes, Docker, Terraform, CI/CD, servers, cloud CLIs.
- `references/seo.md`: pages, Search Console, GA4, Serpstat, crawl exports, content.
- `references/tool-builder.md`: when to build a script or an MCP server, and how.
- `TOKEN-HABITS.md`: session habits for Codex.
Other stacks: apply section 2 as it is.

## 2. Output budget (applies to you and to every agent)
- Filter at the source: the tool's own flags first (`--tail`, `--filter`, `--query`, `--compact`, `-q`, `--json` + `jq`), then a pipe (`grep`, `head`, `tail`, `sort | uniq -c`).
- No command puts more than ~100 lines into the context. If the size is unpredictable (builds, test suites, installs), run `scripts/kb-run.sh -- <command>`: full output goes to a log file; you get the exit code, the error lines and a short tail. Grep the log for more.
- Size before content: `wc -l`, `git diff --stat`, `head -1` of a CSV. Then read only the part you need.
- Search (Grep/Glob) before reading. Read line ranges, not whole files. Never read lock files, vendored or generated code, build output, raw HTML, raw logs or data exports whole.
- Never read the same thing twice; keep a one-line note.
- Ask the framework what it already knows (routes, schema, config, versions) instead of reading code to work it out.
- Batch: independent tool calls go in one turn; chain shell commands with `&&`. Do not poll.
- Big data (API responses, crawls, logs): save to a file, aggregate with a command or script; only the aggregate enters the context.
- Replies: the result, what you verified, what is left. No recap of steps, no re-printing edited code, no narration of the orchestration.

## 3. Triage and routing
Decide in your head; do not write it out. Triage each task separately.
- Small and clear (a few tool calls, little output): do it yourself, directly.
- Several routine steps (commit, rename, run tests, small edits): batch them into ONE scout call; it returns a summary only.
- Pipeline or build failure (Laravel, Flutter iOS/Android, any CI/CD): `kb-run.sh` or a filtered log command first. If the log still needs reading, a scout agent returns only the failing step, the exact error line and its cause.
- App or codebase analysis before a change: an agent returns a summary of at most 5 lines per area.
- Big but decomposable (many files, long documents, research, bulk changes): split and delegate.
- Architecture, unclear bugs, security, final judgment: keep in the main agent. Never delegate the thinking that decides quality.

An agent has its own startup cost. Delegate when the work would pull more than ~10k tokens into your context or needs more than ~5 tool calls; below that, do it yourself.

Agents (ask Codex explicitly to spawn them; Codex delegates when asked or when instructions say so):
- scout: reading long files or logs, searching, extracting, summarizing, web lookups, classifying, reformatting, translating, routine commands.
- builder: drafts, moderate code, tests, comparing options, reviewing work.
- main agent (you), or architect at high effort for the hard core: planning, final decisions, merging results, security-sensitive code, the hardest 10%.

Run independent read-only agents in parallel. Never run parallel agents that edit the same files. Start at the lowest level that fits. Raise reasoning effort only for the piece that needs it.

Escalation: scout -> builder -> you. If a result fails its Done-when check, says NOT FOUND or is unsure, re-run ONCE one level up with a sharper prompt and the failure reason. If it still fails, do that piece yourself. At most two retries per piece. No loops. Never use the strongest model for searching, reformatting, summarizing or reading.

## 4. Agent prompt
An agent cannot see this conversation, and small models succeed only on narrow tasks. Every prompt contains:

Context: <3-6 lines, English. Paths and URLs, not pasted content>
Task: <one narrow job>
Inputs: <paths / URLs>
Rules: filter output at the source; never dump raw files, logs or HTML. <add the 3-5 relevant lines from the domain reference>
Done when: <checkable condition>
Return: <exact format>, max <N> words. Cite file:line or URL for each fact. Write NOT FOUND instead of guessing. Do not fix, suggest or explain beyond the question.

## 5. Build a tool when the same lookup repeats
If the same fetch-and-filter was needed 3 times, or the user says the job is recurring, write a small script that returns only the answer. Build an MCP server only when it needs a live connection or auth, will be used across sessions or by several people, or would be called dozens of times. Read `references/tool-builder.md` first and start from `scripts/mcp-template.mjs`. Check for an existing tool before building. Ask before installing packages, touching credentials or writing to a real system.

## 6. Quality (use as needed, not all at once)
- Verify, don't trust: run the code or the narrowest test; spot-check one or two facts against the source.
- Important output: a second scout agent checks it for errors against a checklist.
- Critical pieces only: 2-3 cheap drafts in parallel; you pick or merge.
- Big job: a short plan file first, then cheaper models execute it step by step.

## 7. Session
- History: write a short context packet from what you know, or let a scout agent read saved material and return only the relevant lines.
- Lasting facts and plans go in a file, not in the chat. Lasting rules go in AGENTS.md, kept short.
- When the topic changes or the session is long, tell the user in one line to start a new session or compact. See `TOKEN-HABITS.md`.

## 8. Finish
Merge everything, do the final check yourself, and give the user one clean answer or file, in their language. Mention a limitation only if it changes what they get. Do not install packages, spend money or touch accounts without asking. If an assumption from step 0 affects the result, say it in one line.
