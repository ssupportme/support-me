#!/usr/bin/env node
/**
 * Ensures every top-level Markdown document in docs/*.md (other than README.md)
 * is linked from docs/README.md.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(root, 'docs');
const index = fs.readFileSync(path.join(docsDir, 'README.md'), 'utf8');

const missing = fs
  .readdirSync(docsDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md')
  .map((entry) => entry.name)
  .filter((name) => !index.includes(`(${name})`) && !index.includes(`(./${name})`))
  .sort();

if (missing.length > 0) {
  console.error('docs/README.md is missing links to:', missing.join(', '));
  process.exit(1);
}

console.log('docs/README.md indexes all top-level docs/*.md files.');
