#!/usr/bin/env node
// Optional Claude Code PreToolUse hook (matcher: Read).
// Blocks whole-file reads of generated/vendored/noise files. A Read that passes
// `limit` (a line range) is always allowed, so targeted reads still work.
import { readFileSync } from 'node:fs';

const NOISE = [
  /(^|\/)(vendor|node_modules|\.dart_tool|\.gradle|Pods|\.terraform|\.next|dist|build)\//,
  /(^|\/)(package-lock\.json|composer\.lock|pubspec\.lock|yarn\.lock|pnpm-lock\.yaml|Podfile\.lock|\.terraform\.lock\.hcl)$/,
  /\.(g|freezed|gr|mocks)\.dart$/,
  /\.(min\.js|min\.css|map)$/,
  /(^|\/)storage\/logs\/.*\.log$/,
  /\.tfstate(\.backup)?$/,
];

let input;
try {
  input = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0); // never break the session on bad input
}
const path = String(input?.tool_input?.file_path ?? '').replace(/\\/g, '/');
const hasRange = input?.tool_input?.limit != null;
if (input?.tool_name === 'Read' && !hasRange && NOISE.some((re) => re.test(path))) {
  console.error(
    `el-kebeer: ${path} is generated/vendored/log content. Do not read it whole. ` +
      'Grep for what you need, then Read with offset+limit, or query it with a command (jq, tail, grep -c).'
  );
  process.exit(2); // exit 2 = block the tool call and show stderr to the model
}
process.exit(0);
