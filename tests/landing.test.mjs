import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const read = (name) => readFileSync(join('dist', name), 'utf8');
const origin = 'https://qaydalaqar.com';
const locations = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);

test('the original public surfaces, resources and feeds still resolve', () => {
  assert.ok(locations.length >= 48);
  assert.equal(new Set(locations).size, locations.length);
  for (const url of locations) {
    assert.equal(new URL(url).origin, origin);
    assert.ok(existsSync(join('dist', new URL(url).pathname, 'index.html')), url);
  }
  for (const name of ['robots.txt', 'rss.xml', 'llms.txt', 'favicon.svg', 'og-image.png']) {
    assert.ok(read(name).length > 0, name);
  }
});

for (const [route, lang, dir] of [['/', 'ar', 'rtl'], ['/en/', 'en', 'ltr']]) {
  const html = read(route + 'index.html');
  test(lang + ' has crawlable HTML and structured data', () => {
    assert.ok(html.includes(`<html lang="${lang}" dir="${dir}"`));
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert.ok(locations.includes(origin + route));
    assert.ok(html.includes(`rel="canonical" href="${origin + route}"`));
    assert.match(html, /hreflang="ar"/);
    assert.match(html, /hreflang="en"/);
    const schema = Array.from(html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs), ([, json]) => JSON.parse(json));
    assert.deepEqual(schema.map(entry => entry['@type']), ['SoftwareApplication','Organization','FAQPage']);
    assert.equal(schema[2].mainEntity.length, 8);
    for (const question of schema[2].mainEntity) {
      assert.ok(html.includes('<summary>' + question.name + '</summary>'), question.name);
    }
  });

  test(lang + ' keeps the pilot limits, signup destinations, guide links and original anchors', () => {
    for (const id of ['features','access','day','faq']) assert.ok(html.includes('id="' + id + '"'));
    const links = Array.from(html.matchAll(/<a [^>]*href="([^"]+)"/g), ([, url]) => url);
    for (const link of ['/pricing','/blog','/about','/resources','/contact','/privacy','/terms',
      'https://app.qaydalaqar.com/auth/signup', 'https://app.qaydalaqar.com/auth/login', 'mailto:info@qaydalaqar.com']) {
      assert.ok(links.includes(link),link);
    }
    for (const link of links) {
      if (link.startsWith('/')) assert.ok(existsSync(join('dist', link, 'index.html')), link);
      if (link.startsWith('#')) assert.ok(html.includes('id="' + link.slice(1) + '"'), link);
    }
    assert.match(html, lang === 'ar' ? /بيانات افتراضية/ : /Sample data/);
    assert.match(html, lang === 'ar' ? /خلال مرحلة الإطلاق التجريبي الحالية الاستخدام متاح بلا رسوم/ : /no fee during the current pilot/);
    assert.match(html, lang === 'ar' ? /الأسعار تُعلن لاحقاً/ : /Pricing will be announced later/);
    assert.match(html, lang === 'ar' ? /دون ربط آلي/ : /no automatic Ejar connection/);
    assert.doesNotMatch(html, /<form\b|<iframe\b|<script[^>]*src="https?:/);
  });
}
