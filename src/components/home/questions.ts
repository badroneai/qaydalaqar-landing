// Keep the pricing FAQ independent of the homepage payment demo.
const smallOffice = {
    q: 'هل قيد العقار مناسب لمكتبي الصغير؟',
    a: 'نعم، صُمِّم أساساً للمكاتب الصغيرة والمتوسطة التي تدير عقارات ووحدات وعقود إيجار. الواجهة عربية بالكامل ومبنية حول يوم المكتب الفعلي.',
  };
const pilot = {
    q: 'كم يكلّفني استخدام النظام؟',
    a: 'خلال مرحلة الإطلاق التجريبي الحالية الاستخدام متاح بلا رسوم. الأسعار تُعلن لاحقاً، ويُبلَّغ المستخدمون الحاليون بها أولاً قبل أي التزام.',
  };
const gettingStarted = {
    q: 'كيف أبدأ؟',
    a: 'اضغط «أنشئ حساب مكتبك»، سجّل بالبريد الإلكتروني، وأنت جاهز خلال دقائق — بلا موافقات ولا انتظار.',
  };
const security = {
    q: 'هل بياناتي في أمان؟',
    a: 'نعم. بيانات كل مكتب معزولة تماماً عن غيره على مستوى قاعدة البيانات، والاتصال مشفّر بالكامل من المتصفح إلى الخادم، مع مراقبة أعطال فورية على بيئة الإنتاج.',
  };
const calendar = {
    q: 'هل يدعم النظام التقويم الهجري؟',
    a: 'نعم، النظام يدعم التقويم الهجري إلى جانب الميلادي كما تعمل المكاتب فعلاً في السوق السعودي.',
  };
const ejar = {
    q: 'عندي عقود على منصة إيجار — هل أعيد إدخالها يدوياً؟',
    a: 'لا. ارفع ملف العقد (PDF) وسيستخرج النظام بياناته الأساسية ويعرضها عليك للمراجعة، وعند تأكيدك يُنشأ العقد وجدول استحقاقاته تلقائياً. هذا استيراد ملف بمراجعتك، وليس ربطاً آلياً بمنصة إيجار.',
  };
const team = {
    q: 'هل يدعم أكثر من مستخدم في المكتب؟',
    a: 'نعم، حسابات لفريق المكتب بأدوار وصلاحيات محددة (مالك، مدير، محاسب)، وكل دور يرى ما يخصه.',
  };
const accounting = {
    q: 'هل أحتاج خبرة محاسبية لاستخدامه؟',
    a: 'لا. النظام مُصمَّم لصاحب المكتب لا للمحاسب: رادار يرتب أولوياتك، ومتابعات واضحة، وتسجيل دفعات مباشر من داخل المتابعة.',
  };
export const faqs = [smallOffice, pilot, gettingStarted, security, calendar, ejar, team, accounting];

export const landingFaqs = [
  smallOffice,
  pilot,
  {
    q: 'كيف أبدأ؟',
    a: 'اختر «أنشئ حساب مكتبك» وسجّل ببريدك الإلكتروني. ويمكنك أولًا تجربة تسجيل دفعة على هذه الصفحة دون حساب.',
  },
  {
    q: 'هل تجربة تسجيل الدفعة تحوّل مبلغًا فعليًا؟',
    a: 'لا. الأرقام في المثال افتراضية. يتغيّر الرصيد المعروض فقط، ولا يُخصم شيء من أي حساب.',
  },
  calendar,
  ejar,
  team,
  {
    q: 'هل أحتاج خبرة محاسبية لاستخدامه؟',
    a: 'لا. يرتّب رادار اليوم أولوياتك، ويمكنك تسجيل الدفعات مباشرة من شاشة المتابعة.',
  },
];

export const englishFaqs = [
  { q: 'Will Qayd suit my small office?', a: 'Qayd is designed for small and medium-sized Saudi offices managing properties, units and leases. The workspace is Arabic-first.' },
  { q: 'How much does Qayd cost?', a: 'There is no fee during the current pilot. Pricing will be announced later. Existing users will be informed first, before any commitment.' },
  { q: 'How do I start?', a: 'Select “Create account” and sign up with your email address. You can try recording a sample payment here without an account.' },
  { q: 'Does the payment demo transfer money?', a: 'No. The demo only changes the figures shown on this page. It uses sample data and never charges an account.' },
  { q: 'Does Qayd support Hijri dates?', a: 'Yes. The workspace supports both Hijri and Gregorian dates.' },
  { q: 'Do I need to retype an Ejar lease?', a: 'Upload your Ejar PDF, check the extracted fields and confirm to create a lease and its schedule. Qayd imports the file. There is no automatic connection to Ejar.' },
  { q: 'Can my team use Qayd?', a: 'Yes. Office accounts have defined roles, including owner, manager and accountant.' },
  { q: 'Do I need accounting experience?', a: 'No. The radar highlights priorities and you can record a payment from its follow-up.' },
];
