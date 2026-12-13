// Render original share artwork directly from the built, localized homepage.
// Render only in an isolated browser context. No public screenshot endpoint.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { site, serveBuild } = require('./preview.cjs');
const viewport = { width: 1200, height: 630 };

const styles = `
  header, footer, main > :not(.hero), .actions, .note, .times { display: none }
  .hero { width: 1064px; height: 630px; padding: 0; gap: 66px;
          grid-template-columns: 490px minmax(0, 1fr); }
  .logo, .light-logo { width: 175px }
  .kicker { margin-top: 25px; font-size: 20px }
  h1 { margin: 12px 0 20px; font-size: 68px }
  html:lang(en) h1 { margin: 18px 0 24px; font-size: 60px }
  .lead { font-size: 21px; line-height: 1.65 }
  .domain { display: block; width: fit-content; margin-top: 27px; font-size: 20px; font-weight: bold; color: var(--action); }
  .ledger { padding: 21px 27px 26px }
  .caption { margin-bottom: 16px }
  .caption h2 { font-size: 23px }
  .caption small { font-size: 16px }
  .entry h3 { font-size: 19px }
  .entry p { font-size: 16px }
  dt { font-size: 16px }
  dd { font-size: 24px }
`;

async function render(browser, lang) {
  const context = await browser.newContext({ viewport, colorScheme: 'light',
    deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const problems = [];
  await serveBuild(context, problems);
  try {
    const page = await context.newPage();
    await page.goto(site + (lang === 'ar' ? '/' : '/en/'));
    await page.addStyleTag({ content: styles });
    await page.evaluate(async () => {
      const intro = document.querySelector('.intro');
      intro.prepend(document.querySelector('.logo'));
      const domain = document.createElement('bdi');
      domain.className = 'domain';
      domain.textContent = new URL(document.querySelector('link[rel=canonical]').href).hostname;
      intro.append(domain);
      await document.querySelector('.light-logo').decode();
      await document.fonts.ready;
    });
    const bounds = await page.evaluate(() => {
      const elements = ['.light-logo','.kicker','h1','.lead','.domain','.desk','.property','.caption','dl'];
      return elements.map(selector => {
        const el = document.querySelector(selector);
        const { left, top, right, bottom, width, height } = el.getBoundingClientRect();
        return { selector, margin: Math.min(left, top, innerWidth - right, innerHeight - bottom),
          visible: width > 0 && height > 0, overflow: el.scrollWidth - el.clientWidth };
      });
    });
    assert.deepEqual(bounds.filter(item => !item.visible || item.margin < 44 || item.overflow > 1), []);
    assert.deepEqual(problems, []);
    const file = 'public/qayd-office-' + lang + '.png';
    const image = await page.screenshot({ path: file, type: 'png' });
    assert.equal(image.readUInt32BE(16), viewport.width);
    assert.equal(image.readUInt32BE(20), viewport.height);
    console.log(file, '1200x630', image.length, 'bytes; minimum margin', Math.floor(Math.min(...bounds.map(b => b.margin))));
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const lang of ['ar','en']) await render(browser, lang);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
