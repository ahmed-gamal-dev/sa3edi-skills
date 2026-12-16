#!/usr/bin/env node
// kb-usage: where did the tokens of a Claude Code session go?
// Usage: node kb-usage.mjs [transcript.jsonl] [--top N]
// With no path it picks the newest transcript of the current project
// (~/.claude/projects/<cwd-with-dashes>/), else the newest one anywhere.
// "weighted" = input + 1.25*cache_write + 0.1*cache_read + 5*output: a rough
// input-token-equivalent for comparing two runs ON THE SAME MODEL. It is not a
// bill and not a percentage of any plan limit.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

const args = process.argv.slice(2);
const topIdx = args.indexOf('--top');
const top = topIdx >= 0 ? Number(args[topIdx + 1]) || 5 : 5;
const given = args.find((a, i) => !a.startsWith('--') && (topIdx < 0 || i !== topIdx + 1));

const jsonlIn = (dir) =>
  existsSync(dir)
    ? readdirSync(dir).filter((f) => f.endsWith('.jsonl')).map((f) => join(dir, f))
    : [];
const newest = (files) =>
  files.map((f) => [f, statSync(f).mtimeMs]).sort((a, b) => b[1] - a[1])[0]?.[0];

function findTranscript() {
  const root = join(homedir(), '.claude', 'projects');
  const here = join(root, process.cwd().replace(/[^a-zA-Z0-9]/g, '-'));
  let pick = newest(jsonlIn(here));
  if (!pick && existsSync(root)) {
    pick = newest(readdirSync(root).flatMap((d) => jsonlIn(join(root, d))));
  }
  return pick;
}

const file = given ?? findTranscript();
if (!file || !existsSync(file)) {
  console.error('kb-usage: no transcript found. Pass the .jsonl path.');
  process.exit(1);
}
// Subagent transcripts may live next to the session file.
const files = [file, ...jsonlIn(join(file.replace(/\.jsonl$/, ''), 'subagents'))];

const byModel = new Map(); // key: model (+ " (subagent)")
const seen = new Set();
const toolCalls = new Map(); // tool_use_id -> label
const results = [];
let turns = 0;

const hint = (input) => {
  const v = input?.command ?? input?.file_path ?? input?.pattern ?? input?.url ?? input?.description ?? '';
  return String(v).replace(/\s+/g, ' ').slice(0, 60);
};
const size = (c) =>
  typeof c === 'string'
    ? c.length
    : Array.isArray(c)
      ? c.reduce((n, b) => n + (b.type === 'text' ? b.text.length : b.type === 'image' ? 6000 : 0), 0)
      : 0;

for (const f of files) {
  const sub = f !== file;
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    if (!line) continue;
    let e;
    try { e = JSON.parse(line); } catch { continue; }
    const m = e.message;
    if (e.type === 'assistant' && m?.usage) {
      for (const b of Array.isArray(m.content) ? m.content : []) {
        if (b.type === 'tool_use') toolCalls.set(b.id, `${b.name} ${hint(b.input)}`.trim());
      }
      if (seen.has(m.id)) continue; // one API response is split over several lines
      seen.add(m.id);
      const key = (m.model ?? 'unknown') + (sub || e.isSidechain ? ' (subagent)' : '');
      const t = byModel.get(key) ?? { calls: 0, in: 0, cw: 0, cr: 0, out: 0 };
      t.calls++;
      t.in += m.usage.input_tokens ?? 0;
      t.cw += m.usage.cache_creation_input_tokens ?? 0;
      t.cr += m.usage.cache_read_input_tokens ?? 0;
      t.out += m.usage.output_tokens ?? 0;
      byModel.set(key, t);
    } else if (e.type === 'user' && m) {
      if (typeof m.content === 'string') { if (!sub && !e.isSidechain) turns++; continue; }
      for (const b of Array.isArray(m.content) ? m.content : []) {
        if (b.type === 'tool_result') results.push({ id: b.tool_use_id, chars: size(b.content) });
        else if (b.type === 'text' && !sub && !e.isSidechain) turns++;
      }
    }
  }
}

const k = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));
const weighted = (t) => Math.round(t.in + 1.25 * t.cw + 0.1 * t.cr + 5 * t.out);
console.log(`transcript: ${file}`);
console.log(`user turns: ${turns}  api calls: ${[...byModel.values()].reduce((n, t) => n + t.calls, 0)}`);
console.log('model | calls | input | cache_write | cache_read | output | weighted');
for (const [model, t] of byModel) {
  console.log(`${model} | ${t.calls} | ${k(t.in)} | ${k(t.cw)} | ${k(t.cr)} | ${k(t.out)} | ${k(weighted(t))}`);
}
const total = results.reduce((n, r) => n + r.chars, 0);
console.log(`tool results: ${results.length}, ~${k(Math.round(total / 4))} tokens entering context (chars/4)`);
console.log(`top ${top} biggest tool results:`);
for (const r of results.sort((a, b) => b.chars - a.chars).slice(0, top)) {
  console.log(`  ~${k(Math.round(r.chars / 4))} tok  ${toolCalls.get(r.id) ?? '(unknown tool)'}`);
}
