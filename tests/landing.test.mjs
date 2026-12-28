import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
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
    assert.equal(schema[2].mainEntity.length, 7);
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
    assert.match(html, lang === 'ar' ? /المكتب والأرقام من خيالنا/ : /The office and its figures are invented/);
    assert.doesNotMatch(html, lang === 'ar' ? /بيانات تجريبية/ : /sample data/i);
    assert.match(html, lang === 'ar' ? /الاستخدام مجاني خلال الإطلاق التجريبي/ : /free during the pilot/);
    assert.match(html, lang === 'ar' ? /وسنبلغ المستخدمين الحاليين بالأسعار أولًا/ : /tell existing users the prices first/);
    assert.match(html, lang === 'ar' ? /دون ربط آلي/ : /no automatic connection to Ejar/);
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

// These public claims are intentionally evaluated in the built HTML,
// including the shared FAQ and metadata, rather than scanning unused components.
const pagesInside = ['features','about','pricing','contact'];
const textInside = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const claimsInside = html => textInside(html) + ' ' + [...html.matchAll(/<meta\b[^>]*\bcontent="([^"]+)"/gi)].map(([,content])=>content).join(' ');
const mainInside = html => textInside(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '');
const linkInside = html => [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([,href])=>href);
const counterInside = '<script async src="https://umami-ten-orpin.vercel.app/script.js" data-website-id="a48475d7-0961-44b5-88f2-95cd124b2308" data-domains="qaydalaqar.com,www.qaydalaqar.com" data-exclude-search="true" data-exclude-hash="true" data-do-not-track="true"></script>';

test('public landing keeps the exact one-account boundary in all four internal pages',()=>{
  const staffPromise = /لها مسؤول|مسؤول[ًا]* لكل متابعة|يحد[ّ]?د مسؤول|سجل نشاط كامل لكل متابعة|من استلمها|أسند المتابعة|توزيع الصلاحيات|ملاحظات على السجلات بصلاحيات واضحة|يعرف زميله من أين يكمل|حسابات الموظفين متاحة|تعيين موظف|تعيين الدور|assign roles|assign a team member|office accountant|assigned to/i;
  // Support staff in Contact, and a negative future-staff FAQ, are not claims
  // of multi-account office workflow.
  for (const route of pagesInside) {
    const html=read(join(route,'index.html'));
    assert.ok(mainInside(html),route+' main content');
    assert.doesNotMatch(claimsInside(html),staffPromise,route+' unpublished account/assignment claim');
    assert.doesNotMatch(claimsInside(html),/يتصل آلي[ًا]* بمنصة إيجار|ربط مباشر مع منصة إيجار|تكامل آلي مع إيجار|يجلب العقد تلقائي[ًا]* من إيجار|automatic Ejar integration|direct Ejar connection/i,route);
    assert.doesNotMatch(claimsInside(html),/(?:[0-9,]+(?:\.[0-9]+)?\s*ريال\s*(?:شهري[ًا]*|سنوي[ًا]*|للاشتراك)|باقة مدفوعة|السعر الشهري|اشتراك شهري|ضمان مدى الحياة|\$[0-9]+\s*\/(?:mo|yr))/i,route+' unapproved pricing');
  }
  const pricing=mainInside(read(join('pricing','index.html')));
  const about=mainInside(read(join('about','index.html')));
  const features=mainInside(read(join('features','index.html')));
  const contact=mainInside(read(join('contact','index.html')));
  assert.match(pricing,/حساب واحد لكل مكتب/);
  assert.match(pricing,/بلا رسوم خلال الإطلاق التجريبي/);
  assert.match(pricing,/سنعلن الأسعار لاحقًا ونبلغ المستخدمين الحاليين أولًا قبل أي التزام/);
  assert.match(pricing,/الاستيراد من الملف دون ربط آلي بمنصة إيجار/);
  // The about page says who stands behind Qayd, who it is for, what it does and how to write to us (founder, 25 Dec 2026).
  for(const fact of [/مكاتب العقارية/,/سعودية/])assert.match(about,fact);
  assert.match(about,/مؤسسة الكسار الرقمية/);
  assert.match(about,/الرقم الوطني الموحد: 7008837028/);
  assert.match(about,/info@qaydalaqar\.com/);
  assert.doesNotMatch(about,/بدأ قيد من|من هنا بدأت|لنفترض|مكان واحد|قصة قيد|[؟?]/,'no invented origin story, no question as an introduction');
  assert.doesNotMatch(about,/الفريق|الموظف|زميله|مسؤول لكل/);
  assert.match(features,/دون ربط آلي بمنصة إيجار/);
  assert.match(features,/تراجع بياناته ومواعيد السداد قبل الحفظ/);
  assert.match(features,/من الاستفسار إلى المعاينة في سجل واحد/);
  assert.match(contact,/نرد خلال 7 أيام/);
  assert.doesNotMatch(contact,/يوم عمل واحد|privacy@/);
  assert.match(contact,/تجنّب إرفاق العقود أو بيانات المستأجرين/);
  assert.match(contact,/info@qaydalaqar\.com/);
});

test('contact page puts one mailto address beside each of the five matters',()=>{
  const list=read(join('contact','index.html')).match(/<section\b[^>]*class="frame matters"[\s\S]*?<ul\b[^>]*>([\s\S]*?)<\/ul>/)?.[1]??'';
  const rows=[...list.matchAll(/<li\b[^>]*>\s*<span\b[^>]*>([^<]+)<\/span>\s*<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(([,matter,href,text])=>[matter,href,text]);
  assert.deepEqual(rows,[
    ['الأسئلة العامة','info'],['طلب التجربة والاشتراك','sales'],['دعم المكاتب المشتركة','support'],
    ['الفواتير والسداد','billing'],['البيانات والخصوصية','info'],
  ].map(([matter,box])=>[matter,`mailto:${box}@qaydalaqar.com`,`${box}@qaydalaqar.com`]));
});

test('Unit 302 illustration agrees with existing home example and is never actual collection',()=>{
  const features=mainInside(read(join('features','index.html')));
  for(const [route,text] of [['features',features]]) {
    assert.match(text,/مثال من مكتب خيالي/,route);
    for(const value of ['302','18,000','4,500','3,000','1,500']) assert.ok(text.includes(value),route+' '+value);
  }
  const f=features.match(/عقد الوحدة 302 قيمة العقد ([\d,]+) ريال، موزعة على (\d+) أقساط ربع سنوية، قيمة كل قسط ([\d,]+) ريال\. تسجّل سدادًا جزئيًا من القسط الثالث: ([\d,]+) ريال\. يبقى من القسط ([\d,]+) ريال/);
  assert.ok(f,'features describes the third installment, not the first contract installment');
  const values=f.slice(1).map(v=>Number(v.replaceAll(',','')));
  assert.deepEqual(values,[18000,4,4500,3000,1500]);
  const [contract,installments,each,received,remaining]=values;
  assert.equal(contract,installments*each);
  assert.equal(each,received+remaining);
  for (const home of ['index.html','en/index.html']) {
    const html=read(home),text=textInside(html);
    for(const value of ['302','18,000','4,500','3,000','1,500']) assert.ok(html.includes(value),home+' '+value);
    assert.match(text,home.startsWith('en/')?/office and its figures are invented/i:/المكتب والأرقام من خيالنا/);
    assert.ok(html.includes('id="collection"'));
  }
});

test('new start workflow is exact, ordered, and all original route links survive',()=>{
  const html=read(join('pricing','index.html'));
  const workflow=html.match(/<ol class="workflow">([\s\S]+?)<\/ol>/)?.[1]??'';
  const stages=[...workflow.matchAll(/<h3>([^<]+)<\/h3>/g)].map(([,title])=>title);
  assert.deepEqual(stages,['أنشئ حساب مكتبك','أضف أول عقار','أضف أول عقد','افتح اليوم']);
  assert.match(textInside(workflow),/أضف وحدة أولًا/);
  assert.match(textInside(workflow),/راجع جدول الدفعات قبل الحفظ/);
  assert.match(textInside(workflow),/سجّل ما وصلك بالفعل/);
  const preserved={
    features:['#radar','#leases','#collection','#office-ledger','#reports','#documents-memory','#enquiries-viewings','/#collection','https://app.qaydalaqar.com/auth/signup'],
    about:['/#day','/features','/contact','mailto:info@qaydalaqar.com','https://elixar.sa/?utm_source=qaydalaqar.com','https://app.qaydalaqar.com/auth/signup'],
    pricing:['/#day','/contact','https://app.qaydalaqar.com/auth/signup','https://app.qaydalaqar.com/auth/login'],
    contact:['/pricing','/resources','/#faq','mailto:info@qaydalaqar.com'],
  };
  for(const route of pagesInside){
    const page=read(join(route,'index.html')),links=linkInside(page);
    for(const href of preserved[route])assert.ok(links.includes(href),route+' '+href);
    assert.equal(page.match(/<h1\b/g)?.length,1,route);
    assert.match(page,/<html lang="ar" dir="rtl"/,route);
    assert.ok(page.includes('rel="canonical" href="'+origin+'/'+route+'/"')||
      page.includes('rel="canonical" href="'+origin+'/'+route+'"'),route+' canonical');
    for(const href of links){
      if(!href.startsWith('/')&&!href.startsWith('#'))continue;
      const target=new URL(href,origin+'/'+route+'/');
      const file=join('dist',target.pathname,'index.html');
      assert.ok(existsSync(file),route+' broken link '+href);
      if(target.hash)assert.ok(readFileSync(file,'utf8').includes('id="'+target.hash.slice(1)+'"'),route+' broken anchor '+href);
    }
  }
  const contact=read(join('contact','index.html'));
  assert.match(contact,/خطوات بدء المكتب/);
  assert.match(contact,/id="copy"/);
  assert.match(contact,/id="copy-result"/);
});

test('keeps exactly one host-limited cookie-less counter on every sitemap route',()=>{
  for(const url of locations){
    const page=read(join(new URL(url).pathname,'index.html'));
    assert.equal(page.split(counterInside).length,2,url);
    assert.doesNotMatch(page.replace(counterInside,''),/<script[^>]*src="https?:/i,url+' extra external script');
  }
});

test('public home source, payment demo, FAQ and localized share images are byte-identical to the reviewed baseline',()=>{
  const pinned = {
    "src/pages/index.astro":"ba2b6b17d434b26206067c6723922aa3d6f45b4cc9ecd8c46c0827c69cfd1769",
    "src/pages/en.astro":"8fdf8df836c61447688802c65e01d4117c0c44a4e42a387a276439b7f24d1c01",
    "src/components/Hero.astro":"4152067609ec9ff9e257da898a22fe8d69b7cfa67aaedd0942bbc9f98dd06858",
    "src/components/CurrencyAmount.astro":"30179f1b1e2b8346c2ec0ad8beae04e912a6215209e7115c0af429e17e2c261e",
    "src/components/SARSymbol.astro":"3c6fd18e307d1cd5bdc510eba8b363fa8b77ea9e925383c21e210443752b5988",
    "src/components/home/Landing.astro":"13dbae93bc244b513ba4213ecf24ce221e7f29e08af3a466ce01179f195f87cf",
    "src/components/home/OfficeGuide.astro":"05cb8c23183600b3b19a87438e3e529483782d0eb80269b24403c28543e8d0da",
    "src/components/home/Property.astro":"2670c7d985181c7efe9c643caf1dc8f07f394f694b2010d9aeba3359d8ad1bea",
    "src/components/home/source.ts":"bb2ca43ae0ec75156a214e97c5b767eaccfddea5f0cf2466bd8c0baefe01307d",
    "src/components/home/questions.ts":"8cb866c31ac705a788430b87b05c09d46dd93edb90b60877c7d6d1ae27f76998",
    "src/styles/landing.css":"abf70448b38bff127fe45faf255dc550e469a9955e30eeba084e9fd48b468949",
    "src/styles/theme.css":"b66844ca14f0eaee792f1155e18baf6d2c5bbe64f7a19eb1b818b8b4837ce5c4",
    "public/qayd-office-ar.png":"4bcf85e0af09e0df125573eab3ba5713c1c8ad266dadb79e9ba7b9e36fdbd38e",
    "public/qayd-office-en.png":"d0aacd78e1207c59b99f2eb80feae06d673cea5deb8fb958b3c097c37ae444fc",
  };
  for(const [file,sha] of Object.entries(pinned))
    assert.equal(createHash('sha256').update(readFileSync(file)).digest('hex'),sha,file);
  assert.match(read('index.html'),/إدارة العقارات والعقود والتحصيل/);
});

test('the about page has an English twin that states the same facts',()=>{
  const ar=read(join('about','index.html')),en=read(join('en','about','index.html'));
  assert.ok(en.includes('<html lang="en" dir="ltr"'));
  for(const page of [ar,en]){
    assert.match(page,/hreflang="ar" href="https:\/\/qaydalaqar\.com\/about"/);
    assert.match(page,/hreflang="en" href="https:\/\/qaydalaqar\.com\/en\/about"/);
    for(const fact of ['7008837028','info@qaydalaqar.com','30'])assert.ok(mainInside(page).includes(fact),fact);
    assert.equal(page.match(/<h3\b/g)?.length,5);
  }
  assert.doesNotMatch(mainInside(en),/[\u0621-\u064a]/,'no Arabic left in the English page');
  assert.ok(linkInside(ar).includes('/en/about')&&linkInside(en).includes('/about'),'the language link opens the same page');
});
