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
  const html = read(join(route, 'index.html'));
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
    assert.match(html, lang === 'ar' ? /بيانات تجريبية/ : /Sample data/);
    assert.match(html, lang === 'ar' ? /خلال مرحلة الإطلاق التجريبي الحالية الاستخدام متاح بلا رسوم/ : /no fee during the current pilot/);
    assert.match(html, lang === 'ar' ? /الأسعار تُعلن لاحقاً/ : /Pricing will be announced later/);
    assert.match(html, lang === 'ar' ? /دون ربط آلي/ : /no automatic Ejar connection/);
    // The only external script is our own cookie-less visit counter (DV 335), exactly once and for the live hosts only.
    const counter = '<script async src="https://umami-ten-orpin.vercel.app/script.js" data-website-id="a48475d7-0961-44b5-88f2-95cd124b2308" data-domains="qaydalaqar.com,www.qaydalaqar.com" data-exclude-search="true" data-exclude-hash="true" data-do-not-track="true"></script>';
    assert.equal(html.split(counter).length, 2);
    assert.doesNotMatch(html.replace(counter, ''), /<form\b|<iframe\b|<script[^>]*src="https?:/);
  });
}

test('share images and alternative text belong only to their localized homepages', () => {
  for (const location of locations) {
    const route = new URL(location).pathname;
    const html = read(join(route, 'index.html'));
    if (!['/', '/en/'].includes(route)) {
      assert.doesNotMatch(html, /qayd-office-(ar|en)\.png/);
      continue;
    }
    const lang = route === '/' ? 'ar' : 'en';
    const file = 'qayd-office-' + lang + '.png';
    const bytes = readFileSync(join('dist', file));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytes.readUInt32BE(16), 1200);
    assert.equal(bytes.readUInt32BE(20), 630);
    const meta = (key) => {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      const tag = new RegExp('<meta ' + attr + '="' + key + '" content="([^"]+)"', 'g');
      const matches = [...html.matchAll(tag)];
      assert.equal(matches.length, 1, route + ' ' + key);
      return matches[0][1];
    };
    assert.equal(meta('og:image:width'), '1200');
    assert.equal(meta('og:image:height'), '630');
    assert.equal(meta('og:image'), origin + '/' + file);
    assert.equal(meta('twitter:image'), meta('og:image'));
    assert.equal(meta('twitter:image:alt'), meta('og:image:alt'));
    assert.match(meta('og:image:alt'), lang === 'ar' ? /قيد العقار/ : /Qayd Al-Aqar/);
  }
});

test('every number on every page is written in Latin digits', () => {
  for (const url of locations) {
    const page = read(join(new URL(url).pathname, 'index.html'));
    const found = page.match(/.{0,24}[\u0660-\u0669\u06F0-\u06F9]+.{0,12}/u);
    assert.equal(found, null, `${url}: ${found?.[0]}`);
  }
});

test('the mark used by the sign-in emails is served as a PNG', () => {
  const file = readFileSync(join('dist', 'email', 'qayd-mark.png'));
  assert.equal(file.subarray(1, 4).toString(), 'PNG');
});

// Not in the product yet: staff accounts (one account per office), choosing a follow-up date, a follow-up that closes itself on payment.
// Change this test in the release that ships one of them.
test('the homepage never promises what the product does not do yet', () => {
  for (const file of ['dist/index.html', 'dist/en/index.html']) {
    const html = readFileSync(file, 'utf8');
    assert.doesNotMatch(html, /دوره في المكتب|أسند المتابعة|محاسب المكتب|المسؤول عن كل متابعة|موعد كل متابعة|موعد الاتصال|انتهت المتابعة(?!؟)/);
    assert.doesNotMatch(html, /assign roles|Assign a team member|office accountant|Assigned to|follow-up date|time to call/i);
  }
});
