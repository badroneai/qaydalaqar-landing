// Inside pages check: actual built local HTML, no network or live app.
// Existing visual.cjs remains the deeper homepage interactive/axe gate.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { mkdirSync } = require('node:fs');
const { join } = require('node:path');
const { site, serveBuild } = require('./preview.cjs');
const routes=['/features/','/about/','/en/about/','/pricing/','/contact/','/','/en/'];
const out='output/playwright/inside';
mkdirSync(out,{recursive:true});

async function review(browser,width,mode){
  const problems=[];
  const context=await browser.newContext({viewport:{width,height:width===1280?900:844},colorScheme:mode,
    reducedMotion:'reduce',serviceWorkers:'block'});
  await serveBuild(context,problems);
  try{
    const page=await context.newPage();
    page.setDefaultTimeout(5000);
    page.on('pageerror',error=>problems.push(error.message));
    for(const route of routes){
      await page.goto(site+route);
      await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
      const label=[route==='/'?'home-ar':route.replace(/\//g,'')||'home',width,mode].join('-');
      const layout=await page.evaluate(()=>{
        const elements=[...document.querySelectorAll('header,main,footer,h1,h2,h3,p,summary,li,.toc a,.inset,.folio,.address,.mail-actions,.primary')];
        return {
          language:document.documentElement.lang,direction:document.documentElement.dir,width:document.documentElement.scrollWidth,
          headings:document.querySelectorAll('h1').length,dark:document.documentElement.classList.contains('dark'),
          missing:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),
          clipped:elements.filter(el=>{
            const r=el.getBoundingClientRect();
            // Hidden panels and inline text with no CSS box are not false failures.
            return r.width>0&&r.height>0&&(r.left < -1||r.right > innerWidth+1||
              el.clientWidth>0&&el.scrollWidth>el.clientWidth+1);
          }).map(el=>el.tagName+'.'+el.className)
        };
      });
      const english=route==='/en/',latin=route.startsWith('/en/');
      assert.deepEqual(layout,{language:latin?'en':'ar',direction:latin?'ltr':'rtl',width,headings:1,dark:mode==='dark',missing:[],clipped:[]},label);
      await page.screenshot({path:join(out,label+'.png'),fullPage:true});
      if(route==='/features/'){
        for(const href of ['#radar','#enquiries-viewings','#leases','#collection','#office-ledger','#reports','#documents-memory']){
          await page.locator('.toc a[href="'+href+'"]').click();
          assert.equal(await page.locator('section:target').count(),1);
          assert.equal(new URL(page.url()).hash,href);
        }
        const sample=page.locator('[aria-labelledby="unit-302-example"]');
        assert.ok(await sample.isVisible());
        const written=await sample.innerText();
        for(const value of ['302','18,000','4,500','3,000','1,500'])assert.ok(written.includes(value),label+' sample '+value);
        assert.equal(await sample.locator('a').getAttribute('href'),'/#collection');
        await sample.screenshot({path:join(out,label+'-example.png')});
      }
      if(route==='/about/'){
        assert.ok((await page.locator('main').innerText()).includes('مؤسسة الكسار الرقمية'));
        assert.ok((await page.locator('main').innerText()).includes('7008837028'));
      }
      if(route==='/pricing/'){
        assert.equal(await page.locator('.workflow h3').count(),4);
        assert.equal(await page.locator('summary').count(),await page.locator('details').count()); assert.ok(await page.locator('summary').count()>0);
        assert.equal(await page.locator('main a[href="https://app.qaydalaqar.com/auth/signup"]').count(),1);
      }
      if(route==='/contact/'){
        assert.equal(await page.locator('.address').getAttribute('href'),'mailto:info@qaydalaqar.com');
        assert.ok((await page.locator('main').innerText()).includes('تجنّب إرفاق العقود أو بيانات المستأجرين'));
      }
      if(route==='/'||english){
        const advance=page.locator('#advance');
        for(const [i,due] of ['4,500','1,500','0'].entries()){
          assert.equal(await page.locator('#day').getAttribute('data-step'),String(i));
          assert.equal(await page.locator('[data-due] span[dir] span').innerText(),due);
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,label);
          if(i<2)await advance.click();
        }
      }
      console.log('PASS',label);
    }
    assert.deepEqual(problems,[],'Unexpected local request or page exception');
  }finally{await context.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    for(const width of [390,1280])for(const mode of ['light','dark'])await review(browser,width,mode);
    console.log('PASS '+routes.length*4+' local route/viewport/theme checks; no external network or live app');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
