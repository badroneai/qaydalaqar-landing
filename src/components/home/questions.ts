// Keep the pricing FAQ independent of the homepage payment demo.
const pilot = {
    q: 'كم يكلّفني استخدام النظام؟',
    a: 'الاستخدام مجاني خلال الإطلاق التجريبي. وسنبلغ المستخدمين الحاليين بالأسعار أولًا، قبل أي التزام.',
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
    a: 'إن كان رفع الملفات متاحًا لمكتبك، فارفع عقد «إيجار» بصيغة PDF، ويقرأ قيد ما يستطيع من بياناته. راجعها وأكمل الناقص، ثم احفظ. وإلا فأدخل بيانات العقد بيدك. الاستيراد من الملف دون ربط آلي بمنصة إيجار',
  };
const team = {
    q: 'هل يعمل عليه أكثر من شخص في المكتب؟',
    a: 'حاليًا حساب واحد لكل مكتب. وسنعلن هنا عن حسابات الموظفين عند إتاحتها.',
  };
const accounting = {
    q: 'هل أحتاج خبرة محاسبية لاستخدامه؟',
    a: 'لا. سجّل الدفعة من شاشة المتابعة، ويحسب قيد ما تبقّى من القسط',
  };
export const faqs = [pilot, gettingStarted, security, calendar, ejar, team, accounting];

export const landingFaqs = [
  pilot,
  {
    q: 'كيف أبدأ؟',
    a: 'اختر «أنشئ حساب مكتبك» وسجّل ببريدك الإلكتروني. ويمكنك أولًا تجربة تسجيل دفعة على هذه الصفحة دون حساب.',
  },
  {
    q: 'هل تجربة تسجيل الدفعة تحوّل مبلغًا فعليًا؟',
    a: 'لا. المكتب والأرقام في المثال من خيالنا. يتغيّر الرصيد المعروض فقط، ولا يُخصم شيء من أي حساب.',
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
  { q: 'How much does Qayd cost?', a: 'Qayd is free during the pilot. We will tell existing users the prices first, before any commitment.' },
  { q: 'How do I start?', a: 'Select “Create account” and sign up with your email address. You can try recording a sample payment here without an account.' },
  { q: 'Does the payment demo transfer money?', a: 'No. The demo only changes the figures shown on this page. The office and its figures are invented, and no account is ever charged.' },
  { q: 'Does Qayd support Hijri dates?', a: 'Yes. Where file upload is enabled for your office, a lease imported from an Ejar file shows Hijri beside Gregorian dates in its payment schedule when the file provides them.' },
  { q: 'Do I need to retype an Ejar lease?', a: 'If file upload is enabled for your office, upload your Ejar PDF and Qayd reads what it can. Check it, complete what is missing, and save. Otherwise, enter the lease by hand. There is no automatic connection to Ejar.' },
  { q: 'Can my team use Qayd?', a: 'Each office currently has one account. We will announce staff accounts here when they are available.' },
  { q: 'Do I need accounting experience?', a: 'No. The Today page lists what needs follow-up, and you can record a payment from its follow-up.' },
];
