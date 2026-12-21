import { articleUrl, type PublicResourceArticle } from '../content/resources';
import { topicUrl, type ResourceTopic } from '../content/resource-topics';
import { templateUrl, type ResourceTemplate } from '../content/resource-templates';
import { solutionUrl, type SolutionPage } from '../content/resource-solutions';

export const guideEntry = (a:PublicResourceArticle) => ({
  title:a.title, href:articleUrl(a), label:a.category, detail:a.description, meta:a.readingTime,
});
export const topicEntry = (t:ResourceTopic) => ({
  title:t.title, href:topicUrl(t), label:t.eyebrow, detail:t.description,
});
export const templateEntry = (t:ResourceTemplate) => ({
  title:t.title, href:templateUrl(t), label:t.category, detail:t.description, meta:t.readingTime,
});
export const solutionEntry = (p:SolutionPage) => ({
  title:p.title, href:solutionUrl(p), label:p.audience, detail:p.description,
});
