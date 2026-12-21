// Offline sweep. Run from the site root after building the Astro pages.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { measureHero } = require('./hero-geometry.cjs');
const { site, serveBuild } = require('./preview.cjs');
const widths = [320,360,375,390,430,540,760,761,768,820,930,1024,1081,1213,1280,1440];

async function inspect(browser,lang,colorScheme) {
  const ctx = await browser.newContext({ colorScheme, serviceWorkers:'block',reducedMotion:'reduce' });
  const errors=[], results=[];
  await serveBuild(ctx,errors);
  try {
    const p=await ctx.newPage();
    p.setDefaultTimeout(5000);
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(site+(lang==='ar'?'/':'/en/'));
    await p.evaluate(()=>document.fonts.ready);
    for (const width of widths) {
      await p.setViewportSize({width,height:width<760?844:900});
      const label=[lang,colorScheme,width].join(' ');
      const gaps=[];
      for (const [i,amount] of ['4,500','1,500','0'].entries()) {
        assert.equal(await p.locator('#day').getAttribute('data-step'),String(i));
        assert.equal(await p.locator('[data-due] span[dir] span').innerText(),amount);
        const layout=await p.evaluate(measureHero);
        assert.ok(layout.valid,label+' '+JSON.stringify(layout));
        gaps.push(...layout.photos.map(photo=>photo.gap));
        const overflow=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll(
          '.opening,.intro,.ledger,.screen,.times button,.instalment,.property,.chapter-switch,.line,.actions,.sheet,.entry:not([hidden])'
        )].filter(el=>el.scrollWidth > el.clientWidth+1).map(el=>el.tagName+'.'+el.className));
        assert.deepEqual(overflow,[],label);
        await p.locator('#advance').click();
      }
      const lines=await p.locator('h1').evaluate(e=>Math.round(e.offsetHeight/parseFloat(getComputedStyle(e).lineHeight)));
      assert.equal(lines,2,label+' unexpected headline wrap');
      results.push({width,minGap:Math.min(...gaps),lines});
    }
    assert.deepEqual(errors,[]);
    return {lang,colorScheme,results};
  } finally { await ctx.close() }
}

(async()=>{
  const b=await chromium.launch({channel:'chrome'});
  try {
    const checks=[];
    for(const lang of ['ar','en']) {
      checks.push(...await Promise.all(['light','dark'].map(mode=>inspect(b,lang,mode))));
    }
    console.log(JSON.stringify({viewports:checks.length*widths.length,states:3*checks.length*widths.length,checks},null,2));
  } finally { await b.close() }
})().catch(e=>{console.error(e);process.exitCode=1});
