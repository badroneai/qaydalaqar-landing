import { articleUrl, PUBLIC_SITE_ORIGIN, type PublicResourceArticle } from './resources';

export interface GlossaryTerm {
  term: string;
  category: string;
  summary: string;
  example?: string;
  relatedSlug?: string;
}

/** Words that appear on Qayd's own screens and reports. */
export const glossaryTerms: GlossaryTerm[] = [
  {
    term: 'دورية الدفع',
    category: 'العقد',
    summary: 'كل كم يحل قسط: شهري، أو ربع سنوي، أو نصف سنوي، أو سنوي.',
    example: '18,000 ريال في السنة بدورية ربع سنوية: أربع دفعات، كل واحدة 4,500 ريال.',
    relatedSlug: 'ejar-contract-import-review',
  },
  {
    term: 'جدول الدفعات',
    category: 'العقد',
    summary: 'مواعيد أقساط العقد ومبالغها، من أول قسط إلى آخره.',
    relatedSlug: 'ejar-contract-import-review',
  },
  {
    term: 'مبلغ الضمان',
    category: 'العقد',
    summary: 'مبلغ يدفعه المستأجر عند التعاقد ويُرد إليه عند الإخلاء بحسب العقد. لا يدخل في قيمة العقد.',
    relatedSlug: 'ejar-contract-import-review',
  },
  {
    term: 'مهلة إشعار التجديد',
    category: 'العقد',
    summary: 'المدة التي يُشعر قبلها أحد الطرفين الآخر بأنه لا يرغب في التجديد. لا تقل عن 60 يومًا قبل نهاية العقد.',
    example: 'عقد ينتهي يوم 20 مارس 2027: آخر يوم للإشعار 19 يناير.',
  },
  {
    term: 'العقد الساري',
    category: 'العقد',
    summary: 'بدأت مدته ولم تنتهِ.',
  },
  {
    term: 'المستحق',
    category: 'التحصيل',
    summary: 'الأقساط التي حلّ موعدها، مدفوعة أو غير مدفوعة.',
    example: 'قسط الوحدة 302 حلّ يوم 15 ديسمبر: المستحق 4,500 ريال.',
    relatedSlug: 'rent-collection-arrears-complete-guide',
  },
  {
    term: 'المحصّل',
    category: 'التحصيل',
    summary: 'المبلغ الذي وصل فعلًا. الوعد لا يدخل فيه.',
    example: 'دفع سالم 3,000 ريال: المحصّل 3,000.',
    relatedSlug: 'rent-collection-arrears-complete-guide',
  },
  {
    term: 'المتبقي',
    category: 'التحصيل',
    summary: 'المستحق ناقص المحصّل.',
    example: '4,500 ناقص 3,000: المتبقي 1,500 ريال.',
  },
  {
    term: 'دفعة جزئية',
    category: 'التحصيل',
    summary: 'سداد أقل من قيمة القسط. القسط يبقى مفتوحًا بالمتبقي منه.',
    relatedSlug: 'rent-collection-arrears-complete-guide',
  },
  {
    term: 'أيام التأخر',
    category: 'التحصيل',
    summary: 'عدد الأيام منذ موعد القسط، حتى لو دُفع جزء منه بعده.',
    relatedSlug: 'rent-collection-arrears-complete-guide',
  },
  {
    term: 'أعمار الديون',
    category: 'التحصيل',
    summary: 'توزيع المتأخر بحسب مدته: من 1 إلى 30 يومًا، ومن 31 إلى 60، ومن 61 إلى 90، وأكثر من 90.',
    relatedSlug: 'rent-collection-arrears-complete-guide',
  },
  {
    term: 'نسبة التحصيل',
    category: 'التحصيل',
    summary: 'كم دُفع من الأقساط التي حلّت في فترة معينة.',
    example: 'حلّ 36,000 ريال ودُفع منها 30,000: النسبة 83%.',
  },
  {
    term: 'كشف حساب المستأجر',
    category: 'التحصيل',
    summary: 'أقساط المستأجر ودفعاته بتواريخها، والمتبقي عليه.',
  },
  {
    term: 'المتابعة',
    category: 'التحصيل',
    summary: 'ما يحتاج إلى اتصال أو إجراء، ومعه ملاحظاته. تبقى مفتوحة حتى ينتهي سببها.',
    relatedSlug: 'daily-real-estate-office-checklist',
  },
  {
    term: 'مصروف العقار',
    category: 'الحسابات',
    summary: 'ما صُرف على عقار بعينه، مثل إصلاح مكيف وحدة فيه.',
    relatedSlug: 'office-ledger-vs-property-ledger',
  },
  {
    term: 'مصروف المكتب',
    category: 'الحسابات',
    summary: 'ما يصرفه المكتب على نفسه، مثل الرواتب وإيجار المكتب.',
    relatedSlug: 'office-ledger-vs-property-ledger',
  },
  {
    term: 'الالتزام',
    category: 'الحسابات',
    summary: 'مبلغ على المكتب يعرف موعده ولم يدفعه بعد.',
    example: 'إيجار المكتب الذي يحل بعد شهرين.',
    relatedSlug: 'office-ledger-vs-property-ledger',
  },
  {
    term: 'الصافي',
    category: 'الحسابات',
    summary: 'المحصّل أو الإيراد بعد طرح المصروفات.',
    relatedSlug: 'office-ledger-vs-property-ledger',
  },
  {
    term: 'التدفق النقدي',
    category: 'الحسابات',
    summary: 'المبالغ التي دخلت والتي خرجت فعلًا في فترة معينة. القسط الذي لم يُدفع لا يظهر فيه.',
  },
];

export function glossaryJsonLd(articles: PublicResourceArticle[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: 'مصطلحات المكتب العقاري',
      inLanguage: 'ar-SA',
      url: `${PUBLIC_SITE_ORIGIN}/resources/terms`,
      hasDefinedTerm: glossaryTerms.map((item) => ({
        '@type': 'DefinedTerm',
        name: item.term,
        description: item.summary,
        inDefinedTermSet: `${PUBLIC_SITE_ORIGIN}/resources/terms`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'أدلة تشرح المصطلحات',
      itemListElement: glossaryTerms
        .filter((item) => item.relatedSlug)
        .map((item, index) => {
          const article = articles.find((candidate) => candidate.slug === item.relatedSlug);
          return {
            '@type': 'ListItem',
            position: index + 1,
            name: item.term,
            url: article ? `${PUBLIC_SITE_ORIGIN}${articleUrl(article)}` : `${PUBLIC_SITE_ORIGIN}/resources/terms`,
          };
        }),
    },
  ];
}
