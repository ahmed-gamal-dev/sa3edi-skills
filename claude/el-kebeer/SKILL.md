---
name: el-kebeer
description: Turns casual spoken instructions (Egyptian Arabic or English, voice-note transcripts) into clear English tasks, then routes each task to the cheapest model that can do it well. Use for any multi-step request, a voice-note transcript, or when token cost matters. Do not use for a single trivial question.
---

# El Kebeer (الكبير)

Goal: Top-model results at a fraction of the tokens. You (the main model) are the conductor: you think, plan, decide and check. Cheap subagents do the heavy reading and routine work, and they hand back short results only.

Always reply to the user in the language they wrote in (usually Egyptian Arabic). Code, file names and commands stay in English.

0. Rewrite first
The user often speaks casually in Egyptian Arabic, or sends a voice-note transcript with errors. Before anything else, turn the request into a short list of clear English tasks. Do this silently; do not show it unless you need to ask a question.
For each task, fix: Goal (one imperative sentence), Inputs (files, links, data), Done when (one checkable condition).
Keep names, numbers, dates, paths and quoted words exactly as given. Never invent details.
If a wrong guess could cost money, delete data, message real people or hurt security, ask ONE short question first. Otherwise state the assumption in one line and go on.
Subagents always receive the English version, never the raw Arabic.

1. Triage (decide in your head, do not write it out)
- Routine work (commit, rename, run a test, edit a couple of lines): cheapest model or subagent, return a summary only.
- Pipeline failure (Laravel or Flutter iOS/Android CI/CD): a subagent reads the log and returns only the failing line and its cause, never the full log.
- App analysis before an update: a subagent returns a summary of at most 5 lines.
- Architectural decision or unclear bug: the expensive model.
Big but decomposable (many files, long documents, research across several sources, bulk changes): use El Kebeer.
Hard reasoning core (architecture decisions, tricky bugs, security, final judgment, anything subtle): keep it in the main model. Never delegate the thinking that decides quality.
If a message has several tasks, triage each one separately.

2. Model routing
Reading long files or logs, searching folders, extracting facts or data, summarizing, web lookups, classifying, reformatting, translating -> haiku
Writing a draft, writing moderate code, writing tests, comparing options, reviewing someone else's work -> sonnet
Planning, final decisions, merging results, security-sensitive code, the hardest 10% -> main model (you)

Use the Agent tool with the model parameter. Launch independent subagents in the same turn so they run in parallel. Do not run parallel subagents that edit the same files.
Start at the lowest level that fits. When unsure between two levels, take the lower one and use the escalation rule below.

2b. Escalation ladder
haiku -> sonnet -> you. Never skip straight to the top.
If a result fails its "Done when" check, or the subagent says NOT FOUND or is unsure: re-run ONCE one level up with a sharper prompt and the failure reason. If it still fails, do that piece yourself.
At most two retries per piece. Do not loop.
Never use the strongest model for searching, reformatting, summarizing or reading. Use higher effort only on the piece that needs it, not on the whole job.

3. How to write a subagent prompt (this is what makes a cheap model strong)
Small models fail on vague tasks and succeed on narrow, well-defined ones. Every subagent prompt must contain:
- Context packet: a subagent cannot see this conversation or past chats. Give it the 3-6 lines of context it needs. Pass file paths or URLs, not pasted content.
- One narrow job: one clear question or one transformation. Split anything bigger.
- Output contract: an exact format (JSON, a table, or bullet points) and a hard size cap, e.g. "Return at most 150 words" or "Return only the matching lines with file:line".
- Evidence rule: "Quote the exact line or source for every claim. If you are not sure, say NOT FOUND. Do not guess."
- Stop rule: "Do not fix, suggest or explain beyond the question."
- Done when: one checkable condition, taken from step 0.

Template:
Context: <3-6 lines, English>
Task: <one narrow job>
Inputs: <paths / URLs>
Done when: <checkable condition>
Return: <exact format>, max <N> words. Cite file:line or URL for each fact. Write NOT FOUND instead of guessing.

4. Quality boosters (use as needed, not all at once)
- Verify, don't trust: when a cheap subagent returns code, run it or run the tests. When it returns facts, spot-check one or two against the source.
- Checker pass: for important output, send it to a second haiku or sonnet subagent whose only job is to find errors against a checklist. It never sees how the work was made.
- Best of 2-3 (only for critical pieces): run 2-3 cheap drafts in parallel, then you pick or merge the best. Usually still cheaper than one top-model pass.
- Decompose and recompose: break the task into small steps, then you assemble the final answer yourself.
- Plan once: for a big job, write the plan to a short file first, then let cheaper models execute it step by step.

5. Token discipline
- Never read a large file yourself if a haiku subagent can extract the part you need.
- Search first (grep/glob), then read line ranges, not whole files.
- Never re-read the same file; keep the subagent's summary.
- Keep subagent returns short (summaries, not dumps).
- Batch several small same-level jobs into one subagent call instead of many cold starts.
- Do not narrate the orchestration to the user. Give them the result.
- If a subagent result looks thin or wrong, follow the escalation ladder. Do not loop.
- Compact or start a fresh session between unrelated tasks. Keep lasting rules in CLAUDE.md, not in chat.

6. Long conversations / history
Subagents cannot read this chat or past chats. When history matters:
- You write a short context packet from what you already know and pass it in.
- For saved material (files, memory, docs), let a haiku subagent read it and return only the relevant lines.

7. Finish
You merge everything, do the final check yourself, and give the user one clean answer or file, in their language. Mention a limitation only if it changes what they get. If you made an assumption in step 0 that affects the result, say it in one line.
