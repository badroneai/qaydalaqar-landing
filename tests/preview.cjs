// Serve only this Astro build. Never fall through to a remote site.
const { resolve, sep } = require('node:path');
const { existsSync } = require('node:fs');
const site = 'http://qayd.test';
const dist = resolve('dist');

async function serveBuild(context, problems) {
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    const file = resolve(dist, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
    if (url.origin !== site || !file.startsWith(dist + sep) || !existsSync(file)) {
      problems.push(url.pathname);
      return route.abort();
    }
    return route.fulfill({ path: file });
  });
}

module.exports = { site, serveBuild };
