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
