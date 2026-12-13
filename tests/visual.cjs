// Run on an Astro production build with Playwright, axe-core and local Chrome.
// Serve the build from memory via intercepted requests. No network fallback.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { resolve, join, sep } = require('node:path');
const { existsSync, mkdirSync } = require('node:fs');

const site = 'http://qayd.test';
const dist = resolve('dist');
const out = 'output/playwright';
mkdirSync(out, { recursive: true });
const widths = [320,390,1280];

async function review(browser, lang, width, mode) {
  const label = [lang, mode, width].join('-');
  const context = await browser.newContext({
    viewport: { width, height: width === 1280 ? 900 : 844 },
    colorScheme: mode, reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  const problems = [];
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    const file = resolve(dist, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
    if (url.origin !== site || !file.startsWith(dist + sep) || !existsSync(file)) {
      problems.push(url.pathname);
      return route.abort();
    }
    return route.fulfill({ path: file });
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => problems.push(error.message));
    await page.goto(site + (lang === 'ar' ? '/' : '/en/'));
    await page.evaluate(() => document.fonts.ready);
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const checks = await page.evaluate(() => ({
      lang: document.documentElement.lang, dir: document.documentElement.dir,
      font: document.fonts.check('700 24px "IBM Plex Sans Arabic"'),
      logo: [...document.querySelectorAll('.logo img')].every(img => img.naturalWidth > 0),
    }));
    assert.deepEqual(checks, { lang, dir: lang === 'ar' ? 'rtl' : 'ltr', font: true, logo: true });
    const theme = page.locator('#theme');
    assert.equal(await theme.getAttribute('aria-pressed'), String(mode === 'dark'));
    await page.screenshot({ path: join(out, label + '.png') });
    if (width === 1280) await page.screenshot({ path: join(out, label + '-page.png'), fullPage: true });
    if (width < 930) {
      const menu = page.locator('#menu');
      const nav = page.locator('#main-nav');
      assert.ok(await menu.isVisible());
      await menu.click();
      assert.ok(await nav.isVisible());
      await page.keyboard.press('Escape');
      assert.ok(await nav.isHidden());
      assert.equal(await page.evaluate(() => document.activeElement.id), 'menu');
      assert.equal(await page.locator('header').evaluate(el => el.offsetHeight < 100), true);
    }
    for (const [i, paid] of [0, 3000, 4500].entries()) {
      const control = page.locator('.times button').nth(i);
      await control.focus();
      await page.keyboard.press('Enter');
      assert.equal(await control.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('.times button[aria-pressed=true]').count(), 1);
      assert.equal(await page.locator('.entry:visible').count(), 1);
      const amounts = await page.locator('.entry:visible dd > span[dir]').evaluateAll(items =>
        items.map(item => {
          const symbol = item.querySelector('svg').getBoundingClientRect();
          const number = item.querySelector('span').getBoundingClientRect();
          return {
            value: Number(item.querySelector('span').textContent.replace(/,/g,'')),
            isolated: getComputedStyle(item).unicodeBidi === 'isolate',
            left: symbol.width > 0 && symbol.right < number.left,
            fits: number.right <= item.closest('dl').getBoundingClientRect().right + 1,
          };
        })
      );
      assert.deepEqual(amounts, [4500,paid,4500-paid].map(value => ({ value, isolated: true, left: true, fits: true })));
      const clips = await page.evaluate(() => {
        const elements = document.querySelectorAll('h1, p, summary, .entry, .times button, header, .caption, .tools, .ledger');
        return [document.documentElement, ...elements].filter(el =>
          el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().left < -1 ||
          el.getBoundingClientRect().right > innerWidth + 1).map(el => el.tagName + '.' + el.className);
      });
      assert.deepEqual(clips, [], label + ' clipped content');
      if (lang === 'ar' && width === 390 && mode === 'light') {
        await page.locator('#day').screenshot({ path: join(out, 'day-' + i + '.png') });
      }
    }
    await page.locator('summary').nth(1).click();
    assert.equal(await page.locator('details[open] p').count(), 1);
    const violations = await page.evaluate(async () => (await axe.run(document, {
      runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},
    })).violations.map(v => [v.id, v.nodes.map(node => node.target)]));
    assert.deepEqual(violations, [],label + ' axe');
    await theme.click();
    assert.equal(await theme.getAttribute('aria-pressed'), String(mode !== 'dark'));
    await page.locator('.tools a[hreflang]').click();
    assert.equal(await page.locator('html').getAttribute('lang'), lang === 'ar' ? 'en' : 'ar');
    assert.equal(await page.locator('#theme').getAttribute('aria-pressed'), String(mode !== 'dark'));
    assert.deepEqual(problems, []);
    console.log('PASS', label);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    console.log('Chrome', browser.version());
    for (const lang of ['ar','en']) {
      for (const width of widths) {
        await Promise.all(['light','dark'].map(mode => review(browser, lang, width, mode)));
      }
    }
    console.log('PASS 12 viewports, 36 scenes, 108 SAR checks, 12 axe scans. No external requests.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
