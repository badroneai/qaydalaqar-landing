import { articleUrl, publicResourceArticles } from '../content/resources';
import { publicResourceTemplates, templateUrl } from '../content/resource-templates';
import { solutionPages, solutionUrl } from '../content/resource-solutions';

const siteOrigin = 'https://qaydalaqar.com';

export function GET() {
  const lines = [
    '# قيد العقار',
    '',
    '> برنامج للمكاتب العقارية في السعودية: عقود الإيجار وجدول دفعاتها، والمتأخرات والمتابعات، ومصروفات العقار، وحسابات المكتب، والتقارير والخطابات. الاستخدام مجاني خلال الإطلاق التجريبي.',
    '',
    '## Public Pages',
    `- Home: ${siteOrigin}/`,
    `- Guides: ${siteOrigin}/resources/`,
    `- Terms: ${siteOrigin}/resources/terms/`,
    '',
    '## Guides',
    ...publicResourceArticles.map((article) => `- ${article.title}: ${siteOrigin}${articleUrl(article)}`),
    '',
    '## Forms to copy',
    ...publicResourceTemplates.map((template) => `- ${template.title}: ${siteOrigin}${templateUrl(template)}`),
    '',
    '## Choosing software',
    ...solutionPages.map((page) => `- ${page.title}: ${siteOrigin}${solutionUrl(page)}`),
    '',
    '## Product Boundaries',
    '- Public content describes product concepts and operational practices.',
    '- The authenticated app lives on app.qaydalaqar.com and is not a public knowledge source.',
    '- Ejar PDF import means user-reviewed file import, not an automatic platform integration.',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
