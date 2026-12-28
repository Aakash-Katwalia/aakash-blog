#!/usr/bin/env node
// Create a new blog post and (optionally) commit + push it.
//
// Usage:
//   npm run new-post -- "My Post Title"
//   npm run new-post -- "My Post Title" --publish   (also commits & pushes to main)

import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';

const args = process.argv.slice(2);
const publish = args.includes('--publish');
const titleParts = args.filter((a) => a !== '--publish');
const title = titleParts.join(' ').trim();

if (!title) {
	console.error('Usage: npm run new-post -- "My Post Title" [--publish]');
	process.exit(1);
}

const slug = title
	.toLowerCase()
	.trim()
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/(^-|-$)/g, '');

const dir = path.join(process.cwd(), 'src', 'content', 'blog');
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

const filePath = path.join(dir, `${slug}.md`);
if (existsSync(filePath)) {
	console.error(`Post already exists: ${filePath}`);
	process.exit(1);
}

const pubDate = new Date().toDateString().slice(4); // e.g. "Dec 28 2025"

const content = `---
title: '${title.replace(/'/g, "\\'")}'
description: ''
pubDate: '${pubDate}'
---

Write your post here.
`;

writeFileSync(filePath, content, 'utf8');
console.log(`Created ${filePath}`);

if (publish) {
	execSync(`git add "${filePath}"`, { stdio: 'inherit' });
	execSync(`git commit -m "post: ${title}"`, { stdio: 'inherit' });
	execSync('git push', { stdio: 'inherit' });
	console.log('Pushed. GitHub Actions will build and deploy automatically.');
} else {
	console.log('Edit the file, then git add/commit/push (or re-run with --publish).');
}
