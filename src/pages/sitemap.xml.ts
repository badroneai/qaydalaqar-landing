import { articleUrl, publicResourceArticles } from '../content/resources';
import { publicResourceTemplates, templateUrl } from '../content/resource-templates';
import { solutionPages, solutionUrl } from '../content/resource-solutions';

export function GET() {
  const staticPages = [
    { url: 'https://qaydalaqar.com/en/', priority: '0.9', changefreq: 'weekly' },
    { url: 'https://qaydalaqar.com/', priority: '1.0', changefreq: 'weekly' },
    { url: 'https://qaydalaqar.com/features/', priority: '0.8', changefreq: 'monthly' },
    { url: 'https://qaydalaqar.com/pricing/', priority: '0.8', changefreq: 'monthly' },
    { url: 'https://qaydalaqar.com/about/', priority: '0.6', changefreq: 'monthly' },
    { url: 'https://qaydalaqar.com/en/about/', priority: '0.5', changefreq: 'monthly' },
    { url: 'https://qaydalaqar.com/contact/', priority: '0.6', changefreq: 'monthly', lastmod: '2026-12-24' },
    { url: 'https://qaydalaqar.com/resources/', priority: '0.9', changefreq: 'weekly' },
    { url: 'https://qaydalaqar.com/resources/terms/', priority: '0.8', changefreq: 'monthly' },
    { url: 'https://qaydalaqar.com/privacy/', priority: '0.3', changefreq: 'yearly', lastmod: '2026-12-24' },
    { url: 'https://qaydalaqar.com/terms/', priority: '0.3', changefreq: 'yearly', lastmod: '2026-12-24' },
  ];

  const resourcePages = publicResourceArticles.map((article) => ({
    url: `https://qaydalaqar.com${articleUrl(article)}`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: article.updatedAt,
  }));

  const templatePages = publicResourceTemplates.map((template) => ({
    url: `https://qaydalaqar.com${templateUrl(template)}`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: template.updatedAt,
  }));

  const solutionSitemapPages = solutionPages.map((page) => ({
    url: `https://qaydalaqar.com${solutionUrl(page)}`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: page.updatedAt,
  }));

  const allPages = [...staticPages, ...templatePages, ...solutionSitemapPages, ...resourcePages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map((page) => `  <url>
    <loc>${page.url}</loc>
    <priority>${page.priority}</priority>
    <changefreq>${page.changefreq}</changefreq>${'lastmod' in page ? `\n    <lastmod>${page.lastmod}</lastmod>` : ''}
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
