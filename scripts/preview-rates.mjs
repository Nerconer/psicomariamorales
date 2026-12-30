// Run only in the matching deployment workflow. Never write business data to Git.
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
  let contactSource;
  if (rates.contact != null) {
    const { phone, email, opens, closes } = rates.contact;
    assert(typeof phone === 'string' && /^\+?[0-9 ()-]+$/.test(phone));
    const digits = phone.replace(/\D/g, '');
    assert(/^\d{7,15}$/.test(digits));
    const international = !phone.startsWith('+') && digits.length === 9 ? '34' + digits : digits;
    assert(typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    for (const hour of [opens, closes]) assert(/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(hour));
    assert(opens < closes);
    revision.push({ phone, email, opens, closes });
    contactSource = { phone: '+' + international, email, opens: opens.replace(/^0/, ''), closes: closes.replace(/^0/, '') };
  }
  const file = 'src/data/practice.ts';
  let source = await readFile(file, 'utf8');
  if (contactSource) {
    for (const [key, value] of Object.entries(contactSource)) {
      const field = new RegExp("^  " + key + ": '[^']*',", 'm');
      assert(field.test(source), 'Contact module has changed');
      source = source.replace(field, () => '  ' + key + ': ' + JSON.stringify(value) + ',');
    }
  }
  const block = /export const PRICES = \{[\s\S]*?\} as const;/;
  assert(block.test(source), 'Pricing module has changed');
  await writeFile(file, source.replace(block, 'export const PRICES = ' + JSON.stringify(prices) + ' as const;'));
  await writeFile('public/pricing-version.txt', createHash('sha256').update(JSON.stringify(revision)).digest('hex'));
}

if (import.meta.main) {
  const { GITHUB_REF, ACTIONS_ID_TOKEN_REQUEST_URL, ACTIONS_ID_TOKEN_REQUEST_TOKEN, PRACTICE_URL } = process.env;
  const production = GITHUB_REF === 'refs/heads/main';
  assert(production || GITHUB_REF === 'refs/heads/develop');
  const url = new URL(PRACTICE_URL);
  assert.equal(url.protocol, 'https:');
  const issuer = new URL(ACTIONS_ID_TOKEN_REQUEST_URL);
  issuer.searchParams.set('audience', production ? 'website-production-pricing' : 'website-development-pricing');
  const token = await fetch(issuer, { headers: { Authorization: 'Bearer ' + ACTIONS_ID_TOKEN_REQUEST_TOKEN }, redirect: 'error' });
  assert(token.ok, 'Unable to identify deployment workflow');
  const { value } = await token.json();
  assert(value);
  const response = await fetch(url, { headers: { Authorization: 'Bearer ' + value }, redirect: 'error' });
  assert(response.ok, 'Practice data unavailable: ' + response.status);
  const data = await response.json();
  if (production) assert(data.contact && Array.isArray(data.locations) && Array.isArray(data.blog), 'Incomplete website data');
  await inject(data);
}
