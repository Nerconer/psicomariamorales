import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { injectBlog } from './preview-rates.mjs';

const post = {
  slug: 'example', title: 'Example', tag: 'Sample', body: 'A **post**.',
  description: 'Sample description', date: '2026-01-02', service: '', seoTitle: '', updatedDate: null,
};

test('a missing feed preserves the static blog and an empty feed withdraws all posts', async () => {
  const cwd = process.cwd();
  const directory = mkdtempSync(join(tmpdir(), 'preview-blog-'));
  try {
    process.chdir(directory);
    mkdirSync('src/data', { recursive: true });
    mkdirSync('public');
    const file = 'src/data/blog.generated.json';
    await injectBlog(null);
    assert.equal(existsSync(file), false);
    for (const feed of [[post], []]) {
      await injectBlog(feed);
      const content = readFileSync(file, 'utf8');
      assert.deepEqual(JSON.parse(content), feed);
      assert.equal(readFileSync('public/blog-version.txt', 'utf8'), createHash('sha256').update(content).digest('hex'));
    }
  } finally {
    process.chdir(cwd);
    rmSync(directory, { recursive: true, force: true });
  }
});

test('rejects duplicate addresses, drafts and unreviewed content before writing', async () => {
  for (const feed of [[post, post], [{ ...post, draft: true }], [{ ...post, body: 'PENDIENTE DE REVISIÓN' }],
    [{ ...post, slug: '../other' }]]) {
    await assert.rejects(injectBlog(feed), { name: 'AssertionError' });
  }
});

test('contact details and hours affect the revision and produce an international WhatsApp number', async () => {
  const { inject } = await import('./preview-rates.mjs');
  const { writeFileSync } = await import('node:fs');
  const original = readFileSync(new URL('../src/data/practice.ts', import.meta.url), 'utf8');
  const cwd = process.cwd();
  const directory = mkdtempSync(join(tmpdir(), 'practice-'));
  try {
    process.chdir(directory);
    mkdirSync('src/data', { recursive: true });
    mkdirSync('public');
    const data = Object.fromEntries(['firstSession', 'online', 'inPerson', 'couple'].map(k => [k, { cents: 2000, minutes: 60 }]));
    data.contact = { phone: '600 00 00 00', email: 'demo@example.org', opens: '08:30', closes: '17:00' };
    data.locations = [];
    const file = 'src/data/practice.ts';
    writeFileSync(file, original);
    await inject(data);
    const source = readFileSync(file, 'utf8');
    for (const value of ['+34600000000', 'demo@example.org', '8:30', '17:00']) assert(source.includes(value));
    const hash = () => readFileSync('public/pricing-version.txt', 'utf8');
    const first = hash();
    data.contact.closes = '18:00';
    writeFileSync(file, original);
    await inject(data);
    assert.notEqual(hash(), first);
    data.contact.opens = '19:00';
    await assert.rejects(inject(data), { name: 'AssertionError' });
  } finally {
    process.chdir(cwd);
    rmSync(directory, { recursive: true, force: true });
  }
});
