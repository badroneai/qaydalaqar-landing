// Keep the pricing FAQ independent of the homepage payment demo.
const pilot = {
    q: 'هل الاستخدام مجاني؟',
    a: 'نعم، خلال الإطلاق التجريبي. نعلن الأسعار لاحقًا، ونبلغ المستخدمين الحاليين أولًا قبل أي التزام.',
  };
const gettingStarted = {
    q: 'كيف أبدأ؟',
    a: 'أنشئ حساب مكتبك بالبريد الإلكتروني، ثم أضف أول عقار.',
  };
const security = {
    q: 'من يطّلع على بيانات المكتب؟',
    a: 'يرى بيانات المكتب من له حساب فيه، بحسب دوره. ومن يدير أنظمة قيد في إلكسار يستطيع تقنيًا الاطلاع عليها',
  };
const calendar = {
    q: 'هل يدعم النظام التقويم الهجري؟',
    a: 'نعم، في العقود المستوردة من ملف «إيجار»، إذا كان رفع الملفات متاحًا لمكتبك وورد التاريخ الهجري في الملف. يظهر بجانب الميلادي في جدول الدفعات.',
  };
const ejar = {
    q: 'هل أعيد كتابة بيانات عقد «إيجار»؟',
    a: 'لا، إذا كان رفع الملفات متاحًا لمكتبك: ارفع عقد «إيجار» بصيغة PDF لتعبئة البيانات المقروءة منه، ثم راجعها وأكمل الناقص قبل الحفظ. وإذا لم يكن متاحًا، فأدخل بيانات العقد يدويًا. الاستيراد من الملف دون ربط آلي بمنصة إيجار.',
  };
const team = {
    q: 'هل يدعم قيد أكثر من مستخدم؟',
    a: 'حاليًا حساب واحد لكل مكتب. وسنعلن هنا عن حسابات الموظفين عند إتاحتها.',
  };
const accounting = {
    q: 'هل يتطلب قيد خبرة محاسبية؟',
    a: 'لا. سجّل الدفعة، ويحسب قيد المتبقي من القسط.',
  };
export const faqs = [pilot, gettingStarted, security, calendar, ejar, team, accounting];

export const landingFaqs = [
  pilot,
  {
    q: 'كيف أبدأ؟',
    a: 'أنشئ حساب مكتبك بالبريد الإلكتروني، أو جرّب العرض التوضيحي في هذه الصفحة دون تسجيل.',
  },
  {
    q: 'هل يحوّل العرض التوضيحي مبلغًا فعليًا؟',
    a: 'لا. المبالغ تجريبية، ولا يُخصم شيء من أي حساب.',
  },
  calendar,
  ejar,
  team,
  {
    q: 'هل يتطلب قيد خبرة محاسبية؟',
    a: 'لا. سجّل الدفعة، ويحسب قيد المتبقي من القسط.',
  },
];

export const englishFaqs = [
  { q: 'How much does Qayd cost?', a: 'Qayd is free during the pilot. We will tell existing users the prices first, before any commitment.' },
  { q: 'How do I start?', a: 'Select “Create account” and sign up with your email address. You can try recording a sample payment here without an account.' },
  { q: 'Does the payment demo transfer money?', a: 'No. The demo only changes the figures shown on this page. It uses sample data and never charges an account.' },
  { q: 'Does Qayd support Hijri dates?', a: 'Yes. Where file upload is enabled for your office, a lease imported from an Ejar file shows Hijri beside Gregorian dates in its payment schedule when the file provides them.' },
  { q: 'Do I need to retype an Ejar lease?', a: 'If file upload is enabled for your office, upload your Ejar PDF and Qayd reads what it can. Check it, complete what is missing, and save. Otherwise, enter the lease by hand. There is no automatic connection to Ejar.' },
  { q: 'Can my team use Qayd?', a: 'Each office currently has one account. We will announce staff accounts here when they are available.' },
  { q: 'Do I need accounting experience?', a: 'No. The Today page lists what needs follow-up, and you can record a payment from its follow-up.' },
];
