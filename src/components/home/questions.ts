// Keep the pricing FAQ independent of the homepage payment demo.
const smallOffice = {
    q: 'هل أستطيع استخدام قيد بمفردي؟',
    a: 'نعم، وهكذا يعمل قيد في الإطلاق التجريبي: حساب واحد لكل مكتب، تدير منه العقارات والعقود والدفعات',
  };
const pilot = {
    q: 'كم يكلّفني استخدام النظام؟',
    a: 'خلال مرحلة الإطلاق التجريبي الحالية الاستخدام متاح بلا رسوم. الأسعار تُعلن لاحقاً، ويُبلَّغ المستخدمون الحاليون بها أولاً قبل أي التزام.',
  };
const gettingStarted = {
    q: 'كيف أبدأ؟',
    a: 'اختر «أنشئ حساب مكتبك» وسجّل بالبريد الإلكتروني، ثم أضف أول عقار',
  };
const security = {
    q: 'من يطّلع على بيانات المكتب؟',
    a: 'يرى بيانات المكتب من له حساب فيه، بحسب دوره. ومن يدير أنظمة قيد في إلكسار يستطيع تقنيًا الاطلاع عليها',
  };
const calendar = {
    q: 'هل يدعم النظام التقويم الهجري؟',
    a: 'نعم، حين يكون رفع الملفات متاحًا لمكتبك، يعرض العقد المستورد من ملف «إيجار» التاريخ الهجري بجانب الميلادي في جدول دفعاته إذا ورد في الملف',
  };
const ejar = {
    q: 'هل أعيد كتابة بيانات عقد «إيجار»؟',
    a: 'إن كان رفع الملفات متاحًا لمكتبك، فارفع ملف العقد بصيغة PDF وصحّح ما استخرجه قيد قبل التأكيد. وإلا فأدخل بيانات العقد بيدك. الاستيراد من الملف دون ربط آلي بمنصة إيجار',
  };
const team = {
    q: 'هل يعمل عليه أكثر من شخص في المكتب؟',
    a: 'ليس بعد. لكل مكتب حساب واحد في الإطلاق التجريبي، ونعلن هنا عن حسابات الموظفين عند إتاحتها',
  };
const accounting = {
    q: 'هل أحتاج خبرة محاسبية لاستخدامه؟',
    a: 'لا. سجّل الدفعة من شاشة المتابعة، ويحسب قيد ما تبقّى من القسط',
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
    a: 'لا. الأرقام في المثال تجريبية. يتغيّر الرصيد المعروض فقط، ولا يُخصم شيء من أي حساب.',
  },
  calendar,
  ejar,
  team,
  {
    q: 'هل أحتاج خبرة محاسبية لاستخدامه؟',
    a: 'لا. صفحة «اليوم» تعرض ما ينتظر متابعتك، ويمكنك تسجيل الدفعات مباشرة من شاشة المتابعة.',
  },
];

export const englishFaqs = [
  { q: 'Can I use Qayd on my own?', a: 'Yes. During the pilot each office has one account to manage its properties, leases and collections.' },
  { q: 'How much does Qayd cost?', a: 'There is no fee during the current pilot. Pricing will be announced later. Existing users will be informed first, before any commitment.' },
  { q: 'How do I start?', a: 'Select “Create account” and sign up with your email address. You can try recording a sample payment here without an account.' },
  { q: 'Does the payment demo transfer money?', a: 'No. The demo only changes the figures shown on this page. It uses sample data and never charges an account.' },
  { q: 'Does Qayd support Hijri dates?', a: 'Yes. Where file upload is enabled for your office, a lease imported from an Ejar file shows Hijri beside Gregorian dates in its payment schedule when the file provides them.' },
  { q: 'Do I need to retype an Ejar lease?', a: 'If file upload is enabled for your office, upload your Ejar PDF, check the extracted fields and confirm. Otherwise, enter the lease by hand. There is no automatic connection to Ejar.' },
  { q: 'Can my team use Qayd?', a: 'Not yet. Each office has one account during the pilot. We will announce staff accounts here when they are available.' },
  { q: 'Do I need accounting experience?', a: 'No. The Today page lists what needs follow-up, and you can record a payment from its follow-up.' },
];
