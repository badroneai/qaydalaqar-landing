export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'قيد العقار',
  description:
    'نظام التشغيل اليومي لمكاتب العقار السعودية: العقارات والوحدات وعقود الإيجار والتحصيل ومصروفات المكتب في مساحة عمل عربية واحدة.',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  inLanguage: 'ar',
  publisher: {
    '@type': 'Organization',
    name: 'قيد العقار',
    url: 'https://qaydalaqar.com',
  },
};

export const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'قيد العقار',
  url: 'https://qaydalaqar.com',
  logo: 'https://qaydalaqar.com/favicon.svg',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'info@qaydalaqar.com',
    contactType: 'customer support',
    availableLanguage: 'Arabic',
  },
};

export const signup = 'https://app.qaydalaqar.com/auth/signup';
export const login = 'https://app.qaydalaqar.com/auth/login';
export type Language = 'ar' | 'en';
export const localize = (lang: Language) => (ar: string, en: string) => lang === 'ar' ? ar : en;
