const { measureHero } = require('./hero-geometry.cjs');
// Run on an Astro production build with Playwright, axe-core and local Chrome.
// Serve the build from memory via intercepted requests. No network fallback.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { join } = require('node:path');
const { mkdirSync } = require('node:fs');

const { site, serveBuild } = require('./preview.cjs');
const out = 'output/playwright/skyline';
mkdirSync(out, { recursive: true });
const widths = [320,390,1280];

async function review(browser, lang, width, mode) {
  const label = [lang, mode, width].join('-');
  const context = await browser.newContext({
    viewport: { width, height: width === 1280 ? 900 : 844 },
    colorScheme: mode, reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  const problems = [];
  await serveBuild(context, problems);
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
      assert.equal(await page.locator('[data-rate]').innerText(), ['50%', '66%', '75%'][i]);
      assert.equal(await page.locator('[data-due] span[dir] span').innerText(), (4500-paid).toLocaleString('en-US'));
      const layout = await page.evaluate(measureHero);
      assert.ok(layout.valid, label+' '+JSON.stringify(layout));
      assert.equal(await page.locator('[data-clock]').innerText(), ['08:00','12:00','16:00'][i]);
      assert.equal(await page.locator('.instalment').count(), 4);
      const collected = (9000 + paid).toLocaleString('en-US');
      assert.equal(await page.locator('[data-sum] span[dir] span').innerText(), collected);
      assert.equal(await page.locator('[data-current] .tag').getAttribute('data-status'), ['late','partial','paid'][i]);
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
    // The top example, the statement and the daily timeline share one sample.
    // The shared button must never restore a partial balance after settlement.
    const primary=page.locator('.secondary');
    assert.equal(await primary.locator('b').innerText(),await page.locator('#advance').innerText());
    await primary.click();
    assert.equal(await page.locator('#day').getAttribute('data-step'),'0');
    await primary.click();
    assert.equal(await page.locator('[data-guide=rate]').textContent(),'66%');
    assert.equal(await page.locator('[data-money=due] span[dir] span').textContent(),'1,500');
    await primary.click();
    assert.equal(await page.locator('[data-money=due] span[dir] span').textContent(),'0');
    assert.equal(await page.locator('[data-guide=rate]').textContent(),'75%');
    await primary.click();
    await primary.click();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'advance');
    for (const i of [1, 2, 0]) {
      if (i !== 1) await page.locator('#advance').click();
      assert.equal(await page.locator('#day').getAttribute('data-step'), String(i));
      assert.equal(await page.locator('[data-rate]').innerText(), ['50%', '66%', '75%'][i]);
      assert.equal(await page.locator('[data-sum] span[dir] span').innerText(), ['9,000', '12,000', '13,500'][i]);
      const step = page.locator('.chapter-switch').nth(i);
      await step.press('Enter');
      assert.equal(await step.getAttribute('aria-expanded'), 'true');
      assert.equal(await page.locator('.chapter-copy:visible').count(), 1);
      assert.equal(await page.locator('.study-panel:visible').count(), 1);
      assert.ok(await page.locator('.study-panel').nth(i).isVisible());
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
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
    await page.waitForLoadState('load');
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
