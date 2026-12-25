import { PUBLIC_SITE_NAME, PUBLIC_SITE_ORIGIN } from './resources';

export interface SolutionPage {
  slug: string;
  title: string;
  description: string;
  audience: string;
  updatedAt: string;
  sections: Array<{
    heading: string;
    body: string[];
    /** First row is the header. */
    table?: string[][];
    list?: string[];
  }>;
  relatedArticleSlugs: string[];
  cta: {
    title: string;
    body: string;
    href: string;
    label: string;
  };
}

export const solutionPages: SolutionPage[] = [
  {
    slug: 'real-estate-office-software-saudi-arabia',
    title: 'برنامج إدارة مكتب عقاري في السعودية',
    description: 'اسأل هذه الأسئلة قبل أن تشترك في أي برنامج. معها أجوبة قيد، حتى التي جوابها «لا».',
    audience: 'لمن يبحث عن برنامج',
    updatedAt: '2026-12-25',
    sections: [
      {
        heading: 'جرّبه بعقد حقيقي',
        body: [
          'خذ عقدًا دفع مستأجره آخر قسط على مرتين. أدخله، وسجّل الدفعتين، ثم انظر: هل المتبقي صحيح؟ وهل وجدت كشف حسابه بسهولة؟',
          'هذه التجربة تقول لك عن البرنامج أكثر مما تقوله صفحة مزاياه، وصفحتنا منها.',
        ],
      },
      {
        heading: 'أسئلة قبل الاشتراك',
        body: ['اسألها لكل برنامج تقارنه. هذه أجوبة قيد اليوم:'],
        table: [
          ['السؤال', 'قيد'],
          ['هل يعمل من الجوال؟', 'نعم، من متصفح الجوال أو الكمبيوتر'],
          ['هل يُنشئ جدول الدفعات من بيانات العقد؟', 'نعم، من تاريخي العقد والإيجار ودورية الدفع'],
          ['هل يقبل سداد القسط على مرات؟', 'نعم، ويحسب المتبقي بعد كل دفعة'],
          ['هل فيه كشف حساب لكل مستأجر؟', 'نعم'],
          ['هل يفصل مصروفات المكتب عن العقارات؟', 'نعم، في دفتر مستقل'],
          ['هل أستطيع تنزيل التقارير؟', 'نعم: التحصيل والاستحقاقات والتدفق النقدي، بملفات تُفتح في إكسل'],
          ['هل يرتبط بمنصة «إيجار»؟', 'لا يوجد ربط آلي. وإذا كان رفع الملفات متاحًا لمكتبك، ترفع ملف العقد وتراجع بياناته قبل الحفظ'],
          ['هل يدخله أكثر من موظف؟', 'لا، حساب واحد لكل مكتب'],
          ['هل يستورد ملف الإكسل؟', 'لا، الإدخال يدوي'],
          ['هل يراسل المستأجرين؟', 'لا'],
          ['هل يُصدر سند قبض؟', 'لا'],
          ['هل يحسب العمولات؟', 'لا، تسجّل مبلغ العمولة إيرادًا للمكتب بيدك'],
          ['كم سعره؟', 'مجاني خلال الإطلاق التجريبي. نعلن الأسعار لاحقًا، ونبلغ المستخدمين الحاليين أولًا قبل أي التزام'],
        ],
      },
      {
        heading: 'إن كان الإكسل يكفيك',
        body: ['عقودك قليلة، وتحدّث ملفك بنفسك، وتعرف منه من تأخر: ابقَ على الإكسل. دليل الإكسل أسفل هذه الصفحة فيه أعمدة الملف، والأسئلة التي تقول لك متى تنتقل.'],
      },
      {
        heading: 'من أين يبدأ المكتب الصغير',
        body: ['بعقار واحد: وحداته، وعقودها السارية، ودفعات كل عقد. إذا وجدت فيه كل صباح اسم المتأخر والمتبقي عليه، فانقل بقية العقارات.'],
      },
    ],
    relatedArticleSlugs: ['excel-real-estate-office-management-guide', 'ejar-contract-import-review', 'rent-collection-arrears-complete-guide'],
    cta: {
      title: 'جرّب قيد بعقد واحد',
      body: 'يكفي بريدك الإلكتروني للتسجيل، بلا بطاقة بنكية.',
      href: 'https://app.qaydalaqar.com/auth/signup',
      label: 'أنشئ حساب مكتبك',
    },
  },
];

export function solutionUrl(page: SolutionPage): string {
  return `/resources/solutions/${page.slug}`;
}

export function solutionJsonLd(page: SolutionPage) {
  const url = `${PUBLIC_SITE_ORIGIN}${solutionUrl(page)}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      inLanguage: 'ar-SA',
      url,
      dateModified: page.updatedAt,
      publisher: {
        '@type': 'Organization',
        name: PUBLIC_SITE_NAME,
        url: PUBLIC_SITE_ORIGIN,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: PUBLIC_SITE_ORIGIN },
        { '@type': 'ListItem', position: 2, name: 'الأدلة', item: `${PUBLIC_SITE_ORIGIN}/resources` },
        { '@type': 'ListItem', position: 3, name: page.title, item: url },
      ],
    },
  ];
}
