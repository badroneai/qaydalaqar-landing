// Serve only this Astro build. Never fall through to a remote site.
const { resolve, sep } = require('node:path');
const { existsSync, statSync } = require('node:fs');
const site = 'http://qayd.test';
const dist = resolve('dist');

async function serveBuild(context, problems) {
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    // Our own visit counter (DV 335): answered empty, so a preview never counts and never leaves the machine.
    if (url.origin === 'https://umami-ten-orpin.vercel.app') return route.fulfill({ contentType: 'application/javascript', body: '' });
    const file = resolve(dist, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
    if (url.origin !== site || !file.startsWith(dist + sep) || !existsSync(file)) {
      problems.push(url.pathname);
      return route.abort();
    }
    const target = statSync(file).isDirectory() ? resolve(file, 'index.html') : file;
    if (!existsSync(target)) {
      problems.push(url.pathname);
      return route.abort();
    }
    return route.fulfill({ path: target });
  });
}

module.exports = { site, serveBuild };
