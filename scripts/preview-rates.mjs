// Run only in the development workflow. Never write business data to Git.
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

function validMapLink(value) {
  if (typeof value !== 'string' || value.length > 4096 || !URL.canParse(value)) return false;
  if (/[\s\\]/.test(value) || /\/(?:\.|%2e){1,2}(?:\/|[?#]|$)/i.test(value)) return false;
  return /^https:\/\/(?:maps\.app\.goo\.gl|goo\.gl\/maps)\/[\w-]+(?:[?#].*)?$/i.test(value) ||
    /^https:\/\/(?:(?:www\.)?google\.(?:com|es)\/maps|maps\.google\.(?:com|es)(?:\/maps)?)(?:\/[^/?#].*|\/?\?q=.+)$/i.test(value);
}

export async function injectBlog(blog) {
  if (blog == null) return;
  assert(Array.isArray(blog));
  const slugs = new Set();
  for (const post of blog) {
    assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug) && !slugs.has(post.slug));
    slugs.add(post.slug);
    assert([post.title, post.tag, post.description, post.body].every(value => typeof value === 'string' && value.trim()));
    assert(!post.draft && !post.body.includes('PENDIENTE DE REVISIÓN'));
    assert(/^\d{4}-\d{2}-\d{2}$/.test(post.date));
    assert(!post.service || /^[a-z0-9-]+$/.test(post.service));
  }
  const content = JSON.stringify(blog);
  await writeFile('src/data/blog.generated.json', content);
  await writeFile('public/blog-version.txt', createHash('sha256').update(content).digest('hex'));
}

export async function inject(rates) {
  await injectBlog(rates.blog);
  const keys = ['firstSession', 'online', 'inPerson', 'couple'];
  const prices = {};
  const revision = [];
  for (const key of keys) {
    const { cents, minutes } = rates[key];
    assert(Number.isSafeInteger(cents) && cents >= 0);
    assert(Number.isSafeInteger(minutes) && minutes > 0);
    prices[key] = { amount: cents / 100, minutes };
    revision.push([cents, minutes]);
  }
  if (rates.locations != null) {
    assert(Array.isArray(rates.locations));
    const locations = rates.locations.map(({ street, postalCode, locality, district, maps }) => {
      assert([street, postalCode, locality, district].every(value => typeof value === 'string'));
      assert(street.trim() && locality.trim() && /^\d{5}$/.test(postalCode));
      assert(validMapLink(maps), 'Missing or invalid Google Maps link');
      return { street, postalCode, locality, district, maps };
    });
    revision.push(locations);
    await writeFile('src/data/locations.json', JSON.stringify(locations));
  }
  const file = 'src/data/practice.ts';
  const source = await readFile(file, 'utf8');
  const block = /export const PRICES = \{[\s\S]*?\} as const;/;
  assert(block.test(source), 'Pricing module has changed');
  await writeFile(file, source.replace(block, 'export const PRICES = ' + JSON.stringify(prices) + ' as const;'));
  await writeFile('public/pricing-version.txt', createHash('sha256').update(JSON.stringify(revision)).digest('hex'));
}

if (import.meta.main) {
  const { GITHUB_REF, ACTIONS_ID_TOKEN_REQUEST_URL, ACTIONS_ID_TOKEN_REQUEST_TOKEN, DEV_RATES_URL } = process.env;
  assert.equal(GITHUB_REF, 'refs/heads/develop');
  const url = new URL(DEV_RATES_URL);
  assert.equal(url.protocol, 'https:');
  const issuer = new URL(ACTIONS_ID_TOKEN_REQUEST_URL);
  issuer.searchParams.set('audience', 'website-development-pricing');
  const token = await fetch(issuer, { headers: { Authorization: 'Bearer ' + ACTIONS_ID_TOKEN_REQUEST_TOKEN }, redirect: 'error' });
  assert(token.ok, 'Unable to identify development workflow');
  const { value } = await token.json();
  assert(value);
  const response = await fetch(url, { headers: { Authorization: 'Bearer ' + value }, redirect: 'error' });
  assert(response.ok, 'Development pricing unavailable: ' + response.status);
  await inject(await response.json());
}
