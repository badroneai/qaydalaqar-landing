import { localize, type Language } from '../components/home/source';

// Public presentation switches only. These do not enable services or change permissions.
import defaults from './capabilities.json';
const displayKeys = ['guideSearch','copyEmail','contactShortcuts','showSignupPanel'] as const;
if (displayKeys.some(key=>typeof defaults[key] !== 'boolean')) {
  throw new Error('Use the four boolean switches exported by Qayd Designer.');
}
export const capabilities = defaults;

export const identity = {
  logoLight: '/qayd.svg',
  logoDark: '/wordmark-white.svg',
  markDark: '/logo-mark-dark.svg',
  icon: '/favicon.svg',
  contact: 'info@qaydalaqar.com',
};

export function navigation(lang:Language) {
  const t = localize(lang);
  const links = [
    ['#day',t('العرض التوضيحي', 'Office demo')],
    ['/features',t('المزايا','Features (AR)')],
    ['/resources',t('مركز المعرفة','Guides (AR)')],
    ['#faq',t('الأسئلة الشائعة','FAQ')],
    ...(lang==='en' ? [['/en/about','About']] : []),
  ];
  const pages = [
    ['/pricing',t('البدء','Getting started')], ['/resources',t('الأدلة العملية','Guides')],
    ['/about',t('من نحن','About')], ['/blog',t('المدونة','Blog')],
    ['/contact',t('تواصل معنا','Contact')], ['/privacy',t('سياسة الخصوصية','Privacy')],
    ['/terms',t('شروط الاستخدام','Terms')],
  ];
  return { links, pages };
}
