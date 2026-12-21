// Validate every built route, not only the home page, using local files.
const { chromium } = require('playwright');
const { site, serveBuild } = require('./preview.cjs');
const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');
const paths = Array.from(readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g), m=>new URL(m[1]).pathname);
const pages = ['pricing','resources','about','blog','contact','privacy','terms'];
const app = 'https://app.qaydalaqar.com/auth/';
const strip = s => s.replace(/\/$/, '') || '/';

async function checkRoute(p, path, width, dark) {
  await p.goto(site+path);
  await p.evaluate(()=>document.fonts.ready);
  const state = await p.evaluate(() => ({
    title: document.querySelectorAll('h1').length,
    logos: document.querySelectorAll('.masthead .logo').length,
    sharedNav: !!document.querySelector('#main-nav') && !!document.querySelector('footer.frame'),
    dark: document.documentElement.classList.contains('dark'),
    legacyFonts: !!document.querySelector('link[href*="fonts.google"]'),
    text: getComputedStyle(document.body).getPropertyValue('--ink').trim(),
    width: document.documentElement.scrollWidth,
    missing: [...document.images].filter(i=>!i.complete || !i.naturalWidth).map(i=>i.src),
    dupes: [...document.querySelectorAll('[id]')].filter(e=>document.getElementById(e.id)!==e).map(e=>e.id),
    login: document.querySelector('.login').href,
    nav: [...document.querySelectorAll('footer a[href^="/"]')].map(a=>a.getAttribute('href').slice(1)),
    clipped: [...document.querySelectorAll('h1,h2,h3,summary,.toc a,.shelf-item,.masthead,.primary,.address')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className)
  }));
  assert.ok(state.text,path+' theme');
  assert.deepEqual({...state,text:undefined},{
    title:1,logos:1,sharedNav:true,dark,legacyFonts:false,text:undefined,width,
    missing:[],dupes:[],login:app+'login',nav:pages,clipped:[]
  },path+' at '+width+': '+JSON.stringify(state));
}

async function follow(p,dark) {
  await p.goto(site+'/');
  await p.locator('#theme').click();
  for(const name of pages) {
    await p.locator('footer a[href="/'+name+'"]').click();
    await p.waitForLoadState('load');
    assert.equal(strip(new URL(p.url()).pathname),'/'+name);
    assert.equal(await p.locator('#theme').getAttribute('aria-pressed'),String(!dark),name+' theme at '+p.viewportSize().width);
    assert.equal(await p.locator('footer [aria-current=page]').count(),1);
    if(['privacy','terms'].includes(name)) {
      assert.equal(await p.locator('.legal section').count(),6);
      for(const link of await p.locator('.toc a').all()) {
        await link.click();
        assert.equal(await p.locator('section:target').count(),1);
      }
    }
    if(name==='pricing') {
      assert.equal(await p.locator('summary').count(),8);
      await p.locator('summary').nth(1).click();
      assert.ok(await p.locator('details[open]').isVisible());
    }
    if(name==='resources' && await p.locator('#find-guide').isVisible()) {
      const search=p.locator('#find-guide');
      const n=await p.locator('[data-record]:visible').count();
      await search.fill('ايجار');
      assert.ok(await p.locator('[data-record]:visible').count()>0);
      await search.fill('qzz_nothing_here');
      assert.equal(await p.locator('[data-record]:visible').count(),0);
      await p.locator('.results button').click();
      assert.equal(await p.locator('[data-record]:visible').count(),n);
    }
    if(name==='contact') assert.equal(await p.locator('.address').getAttribute('href'),'mailto:info@qaydalaqar.com');
    await p.locator('.logo').click();
    await p.waitForLoadState('load');
    assert.equal(new URL(p.url()).pathname,'/');
  }
}
(async()=>{
  assert.ok(paths.length>=48);
  const browser=await chromium.launch({channel:'chrome'});
  try {
    for(const [width,dark] of [[320,true],[390,false],[768,false],[1440,true]]) {
      const problems=[];
      const c=await browser.newContext({viewport:{width,height:900},colorScheme:dark?'dark':'light',reducedMotion:'reduce',serviceWorkers:'block'});
      try {
        await serveBuild(c,problems);
        const page=await c.newPage();
        page.setDefaultTimeout(5000);
        page.on('pageerror',err=>problems.push(err.message));
        for(const route of paths) await checkRoute(page,route,width,dark);
        await follow(page,dark);
        assert.deepEqual(problems,[]);
        console.log('PASS',width,dark?'dark':'light',paths.length,'routes, 7 footer journeys, theme persistence and return');
      } finally {await c.close()}
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
