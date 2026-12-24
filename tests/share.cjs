const { measureHero } = require('./hero-geometry.cjs');
// Render original share artwork directly from the built, localized homepage.
// Render only in an isolated browser context. No public screenshot endpoint.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { site, serveBuild } = require('./preview.cjs');
const viewport = { width: 1200, height: 630 };

const styles = `
  header, footer, main > :not(.hero), .actions, .note, #advance { display:none }
  .hero .opening { width: 1088px; min-height:630px; height:630px; padding:0 }
  .intro .logo, .intro .light-logo { width:155px; height:auto; display:block }
  .kicker { margin-top: 23px; font-size:18px }
  html[lang=ar] .intro h1 { margin:12px 0 18px; font-size:63px }
  html:lang(en) h1 { margin:18px 0 22px; font-size:53px }
  .lead { font-size:20px; line-height:1.65 }
  .domain { display:block; width:fit-content; margin-top:22px; font-size:20px; font-weight:bold; color:var(--action) }
  .intro { margin: 0; padding:0 }
  .hero .stage { height:540px; --phone-width:270px }
  .stage .device { margin:0; zoom:.855 }
  .hero .opening {grid-template-columns: .96fr 1.04fr}
  .hero .lead {max-width:440px}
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
      const skyline = new Image();
      skyline.src = '/riyadh-dusk.webp';
      await skyline.decode();
      await document.fonts.ready;
    });
    const layout = await page.evaluate(measureHero);
    assert.ok(layout.valid, 'Share artwork '+JSON.stringify(layout));
    const bounds = await page.evaluate(() => {
      const elements = ['.light-logo','.kicker','h1','.lead','.domain','.device','.panel','.property','.balance','[data-due]','.stage','.city-photo','.rate'];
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

// Shared link image for secondary pages. Keep the mark, photo and fonts in sync.
async function renderSecondary(browser) {
  const context = await browser.newContext({viewport,colorScheme:'light',deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'});
  const problems = [];
  await serveBuild(context,problems);
  try {
    const page=await context.newPage();
    // Take the same copy readers actually see on the built Arabic homepage.
    // A deliberate future headline change must update the acceptance contract,
    // rather than silently reintroducing a different secondary share promise.
    await page.goto(site+'/');
    const home=await page.evaluate(()=>{
      const heading=document.querySelector('.hero #headline');
      const accent=heading.querySelector('em');
      const plain=Array.from(heading.childNodes).filter(node=>node.nodeType===Node.TEXT_NODE)
        .map(node=>node.textContent).join(' ').trim().replace(/\s+/g,' ');
      return {plain,accent:accent.textContent.trim(),kicker:document.querySelector('.hero .intro .kicker').textContent.trim()};
    });
    assert.deepEqual(home,{plain:'إدارة العقارات',accent:'والعقود والتحصيل',kicker:'للمكاتب العقارية في السعودية'},
      'Secondary artwork must use the approved current homepage headline and audience');
    await page.goto(site+'/about/');
    await page.addStyleTag({content:`
      header,footer,.inside .warm ~ *,.origin .text-link,.skyline span {display:none}
      .inside .origin {height:630px;padding:62px 0;gap:62px}
      .origin .logo,.origin .light-logo {width:198px;height:auto}
      .origin .kicker {margin-top:42px;font-size:21px}
      .inside .origin h1 {font-size:62px;line-height:1.43;padding-block-end:5px;margin:16px 0 27px}
      .origin .standfirst {font-size:25px;color:var(--action);font-weight:bold;width:fit-content}
    `});
    const bounds=await page.evaluate(async (copy) => {
      const container=document.querySelector('.origin > div');
      container.prepend(document.querySelector('.logo'));
      container.querySelector('.kicker').textContent=copy.kicker;
      const heading=container.querySelector('h1');
      const accent=document.createElement('em');
      accent.textContent=copy.accent;
      heading.replaceChildren(copy.plain,document.createElement('br'),accent);
      const domain=container.querySelector('.standfirst');
      domain.dir='ltr';
      domain.textContent=new URL(document.querySelector('link[rel=canonical]').href).hostname;
      const photo = new Image();
      photo.src=getComputedStyle(document.querySelector('.skyline')).backgroundImage.slice(5,-2);
      await Promise.all([document.fonts.ready,photo.decode(),container.querySelector('.light-logo').decode()]);
      return ['.light-logo','.kicker','h1','.standfirst','.skyline'].map(selector=>{
        const el=container.querySelector(selector)||document.querySelector('.origin '+selector);
        const box=el.getBoundingClientRect();
        return {selector,visible:box.width>0&&box.height>0,
          margin:Math.min(box.x,box.y,innerWidth-box.right,innerHeight-box.bottom),
          overflowX:el.scrollWidth-el.clientWidth,overflowY:el.scrollHeight-el.clientHeight};
      });
    },home);
    assert.deepEqual(bounds.filter(item=>!item.visible||item.margin<44||item.overflowX>1||item.overflowY>1),[],
      'Secondary share artwork must remain visible with no clipping and 44px safe margins');
    assert.deepEqual(problems,[]);
    const image=await page.screenshot({path:'public/og-image.png',type:'png'});
    assert.equal(image.readUInt32BE(16),viewport.width);
    assert.equal(image.readUInt32BE(20),viewport.height);
    console.log('public/og-image.png 1200x630',image.length,'bytes; minimum margin',Math.floor(Math.min(...bounds.map(b=>b.margin))));
  } finally { await context.close(); }
}

(async () => {
  const args=process.argv.slice(2);
  assert.ok(args.length===0||args.length===1&&args[0]==='--secondary-only','Usage: node tests/share.cjs [--secondary-only]');
  const secondaryOnly=args.length===1;
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    if(!secondaryOnly)for (const lang of ['ar','en']) await render(browser, lang);
    await renderSecondary(browser);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
