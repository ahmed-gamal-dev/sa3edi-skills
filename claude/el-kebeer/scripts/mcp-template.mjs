#!/usr/bin/env node
// Zero-dependency MCP server template (stdio, newline-delimited JSON-RPC 2.0).
// Copy it into the project, delete the example tools, add your own to TOOLS.
// Needs Node 18+. No npm install.
//
// Token rules for every tool you add:
//  - description: ONE short line. Every word is re-sent with the tool list.
//  - few tools (<= 5), few params, no optional params that are rarely used.
//  - return the answer, not the data: counts, top-N, matching lines. Hard-cap it.
//  - secrets come from process.env, never from this file or from tool arguments.
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

const SERVER = { name: 'kebeer-tools', version: '0.1.0' };
const MAX_CHARS = 4000; // hard cap on any tool result (~1k tokens)

const TOOLS = [
  {
    name: 'log_summary',
    description: 'Group matching lines of a log file; returns top repeated messages with counts.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string' },
        pattern: { type: 'string', description: 'regex, default error|exception|fatal' },
        top: { type: 'number', description: 'default 10' },
      },
      required: ['path'],
    },
    run({ path, pattern = 'error|exception|fatal', top = 10 }) {
      const re = new RegExp(pattern, 'i');
      const counts = new Map();
      let total = 0;
      for (const line of readFileSync(path, 'utf8').split('\n')) {
        if (!re.test(line)) continue;
        total++;
        // Strip timestamps, ids and numbers so identical errors group together.
        const key = line
          .replace(/\[?\d{4}-\d{2}-\d{2}[T ][\d:.,+Z-]+\]?/g, '')
          .replace(/\b[0-9a-f]{8,}\b/gi, '#')
          .replace(/\d+/g, 'N')
          .trim()
          .slice(0, 200);
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
      const rows = [...counts].sort((a, b) => b[1] - a[1]).slice(0, top);
      return [`${total} matching lines, ${counts.size} distinct`, ...rows.map(([m, c]) => `${c}x ${m}`)].join('\n');
    },
  },
  {
    name: 'page_seo',
    description: 'Fetch a URL; returns status, title, meta description, canonical, robots, h1s, hreflang and JSON-LD types.',
    inputSchema: { type: 'object', properties: { url: { type: 'string' } }, required: ['url'] },
    async run({ url }) {
      const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'kebeer-tools/0.1' } });
      const html = await res.text();
      const one = (re) => (html.match(re)?.[1] ?? '').replace(/\s+/g, ' ').trim();
      const all = (re) => [...html.matchAll(re)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
      const meta = (name) =>
        one(new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`, 'i')) ||
        one(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${name}["']`, 'i'));
      const types = all(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi).flatMap((j) =>
        [...j.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((m) => m[1])
      );
      return [
        `status: ${res.status}${res.redirected ? ` (redirected to ${res.url})` : ''}`,
        `title: ${one(/<title[^>]*>([\s\S]*?)<\/title>/i)}`,
        `description: ${meta('description')}`,
        `canonical: ${one(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']*)["']/i)}`,
        `robots: ${meta('robots') || '(none)'}  x-robots-tag: ${res.headers.get('x-robots-tag') ?? '(none)'}`,
        `h1: ${all(/<h1[^>]*>([\s\S]*?)<\/h1>/gi).join(' | ') || '(none)'}`,
        `hreflang: ${all(/<link[^>]+hreflang=["']([^"']*)["']/gi).join(', ') || '(none)'}`,
        `json-ld: ${[...new Set(types)].join(', ') || '(none)'}`,
        `html bytes: ${html.length}`,
      ].join('\n');
    },
  },
];

// ---- protocol plumbing: no need to edit below this line ----
const send = (msg) => process.stdout.write(JSON.stringify(msg) + '\n');
const reply = (id, result) => send({ jsonrpc: '2.0', id, result });
const fail = (id, code, message) => send({ jsonrpc: '2.0', id, error: { code, message } });

async function handle(msg) {
  const { id, method, params } = msg;
  if (id === undefined) return; // notification (e.g. notifications/initialized)
  if (method === 'initialize') {
    return reply(id, {
      protocolVersion: params?.protocolVersion ?? '2024-11-05',
      capabilities: { tools: {} },
      serverInfo: SERVER,
    });
  }
  if (method === 'ping') return reply(id, {});
  if (method === 'tools/list') {
    return reply(id, { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) });
  }
  if (method === 'tools/call') {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) return fail(id, -32602, `unknown tool: ${params?.name}`);
    try {
      let text = String(await tool.run(params.arguments ?? {}));
      if (text.length > MAX_CHARS) text = text.slice(0, MAX_CHARS) + `\n[truncated at ${MAX_CHARS} chars]`;
      return reply(id, { content: [{ type: 'text', text }] });
    } catch (err) {
      return reply(id, { content: [{ type: 'text', text: `error: ${err.message}` }], isError: true });
    }
  }
  fail(id, -32601, `method not found: ${method}`);
}

createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return fail(null, -32700, 'parse error'); }
  handle(msg).catch((err) => fail(msg.id ?? null, -32603, err.message));
});
