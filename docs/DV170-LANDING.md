# قيد العقار | دليل مراجعة صفحة الهبوط

13 ديسمبر 2026، الرياض · مستودع `qaydalaqar-landing` · فرع `codex/dv170-qayd-landing` · الأساس `56f1543`

**المنتج الحقيقي، صفحة الهبوط.** حالة النسخة محلية. مشهد «يوم في المكتب» داخلها نموذج عرض ببيانات افتراضية. لا حساب ولا عملية دفع ولا إرسال. لا تقيس هذه النتيجة تطبيق `ged` أو الصفحات العربية الداخلية.

المعيار: B1..B10 = ✅ ✅ ✅ ✅ ✅ ✅ ✅ ✅ ✅ ✅

| البند | التحقق والدليل |
|---|---|
| B1 ✅ | [التشغيل](../README.md) على تصدير نظيف من فهرس Git. نجحت الاستجابات محليًا على `/` و`/en/` و`/pricing/` برمز 200 |
| B2 ✅ | صفحة عربية باتجاه RTL وإنجليزية باتجاه LTR. تفحصت الأزرار والمبالغ وعناوين الصفحة ومسارات تغيير اللغة |
| B3 ✅ | مفتاح المظهر ظاهر في الرأس. يبدأ بحسب النظام ويحتفظ باختيار الزائر بعد تبديل اللغة. تشمل الصور كلا المظهرين |
| B4 ✅ | [المبلغ](../src/components/CurrencyAmount.astro) يعزل رمز الريال والرقم داخل LTR. فُحصت إحداثيات 108 مبالغ، وكان الرمز يسار الرقم في كل حالة. مسارا الرسم في [SARSymbol](../src/components/SARSymbol.astro) مطابقان لأصل قيد |
| B5 ✅ | شعار S2 وألوان قيد وخطّاه بوزني 400 و700، مع رسم عقاري أصلي. [الصفحة الكاملة](../output/playwright/ar-light-1280-page.png) |
| B6 ✅ | 6 اختبارات للبناء، و12 تركيبة للمتصفح، و36 حالة تفاعلية. لم يرصد axe مخالفات في 12 فحصًا ضمن نطاق القواعد المحدد أدناه |
| B7 ✅ | لم يجد Gitleaks أسرارًا في سجل الفرع أو نسخة مراجعة من ملفاته. لا متغيرات سرية مطلوبة ولا تغيير إعدادات. راقب الاختبار الطلبات الصادرة من صفحتي الهبوط ورفض كل وجهة خارجية، ولم يسجل مخالفات |
| B8 ✅ | [صدر الملف التعريفي](../README.md) يحدد الجمهور والغرض والحالة والخطوة التالية |
| B9 ✅ | [الموقع والتراجع](../README.md) يحددان المستودع والفرع والنطاق وVercel ومصدر البيانات وخيار التراجع |
| B10 ✅ | الحالة المحلية مذكورة في الملف التعريفي. لم يُغيَّر الموقع العام. يستلزم أي نشر قرار باب 3 |

## ماذا يراجع بدر؟

| الواجهة | 320 | 390 | 1280 | صفحة كاملة |
|---|---|---|---|---|
| عربي فاتح | [صورة](../output/playwright/ar-light-320.png) | [صورة](../output/playwright/ar-light-390.png) | [صورة](../output/playwright/ar-light-1280.png) | [صورة](../output/playwright/ar-light-1280-page.png) |
| عربي داكن | [صورة](../output/playwright/ar-dark-320.png) | [صورة](../output/playwright/ar-dark-390.png) | [صورة](../output/playwright/ar-dark-1280.png) | [صورة](../output/playwright/ar-dark-1280-page.png) |
| إنجليزي فاتح | [صورة](../output/playwright/en-light-320.png) | [صورة](../output/playwright/en-light-390.png) | [صورة](../output/playwright/en-light-1280.png) | [صورة](../output/playwright/en-light-1280-page.png) |
| إنجليزي داكن | [صورة](../output/playwright/en-dark-320.png) | [صورة](../output/playwright/en-dark-390.png) | [صورة](../output/playwright/en-dark-1280.png) | [صورة](../output/playwright/en-dark-1280-page.png) |

جرّب اختيار الساعة في الشقة نفسها. في [الثامنة](../output/playwright/day-0.png) ترى الدفعة المتأخرة، وعند [الظهر](../output/playwright/day-1.png) ترى السداد الجزئي، وعند [الرابعة](../output/playwright/day-2.png) يصبح المتبقي صفرًا. يقيس الاختبار أن المستحق ثابت وأن المسدّد والمتبقي متطابقان معه. لا يحفظ العرض هذه الحالات.

## إعادة الفحص

جرى التحقق على Node.js 24.24.0 وnpm 11.21.3 وAstro 4.16.19. بعد [التثبيت](../README.md) شغّل

```sh
npm run build && node --test tests/landing.test.mjs
```

خرج البناء بـ48 صفحة، منها 47 مسارًا سابقًا وصفحة إنجليزية واحدة. يشمل فحص البناء ملفات خريطة الموقع وRSS و`llms.txt` والروابط الأساسية والبيانات المنظمة والأسئلة الظاهرة. يُظهر البناء تنبيهًا من Browserslist عن قدم بيانات التوافق. أُبقيت الاعتماديات وملف القفل كما هي.

لفحص المتصفح على جهاز عليه Chrome، يشغّل الأمر التالي أدوات الفحص خارج اعتماديات التطبيق ويعيد توليد 19 صورة في `output/playwright/`. قد يحتاج أول تشغيل إلى تنزيل أدوات الفحص من npm. يعرض الاختبار ملفات `dist/` محليًا باعتراض الطلبات.

```sh
npm exec --yes --package=playwright@1.61.1 --package=axe-core@4.13.0 -c 'NODE_PATH="$(dirname "$(dirname "$(command -v playwright)")")" node tests/visual.cjs'
```

اختُبر Chrome 159.0.8154.58. يتحقق [اختبار المتصفح](../tests/visual.cjs) من الاتجاه، وجود الخط والشعار، أوقات اليوم بلوحة المفاتيح، الأسئلة، قائمة الجوال ومفتاح الهروب، تغيير المظهر واللغة، والاحتواء. شُغّل axe-core لمجموعات WCAG 2.0 و2.1 من المستويين A وAA على الحالة الأخيرة مع سؤال مفتوح في كل تركيبة. لم يشمل الفحص أجهزة فعلية أو قارئ شاشة أو Safari أو حسابًا حيًا.

استُخدم Gitleaks 8.30.1 على التاريخ وعلى نسخة ملفات العمل المتتبعة فقط. لإعادة الاختبار من نسخة مراجعة نظيفة قبل تثبيت الحزم

```sh
gitleaks git --redact --no-banner .
gitleaks dir --redact --no-banner .
```

## مصادر التصميم وحدود القرار

جرت مراجعة المراجع التالية في 13 ديسمبر 2026.

- من [Linear](https://linear.app/) أخذنا مبدأ إظهار سير العمل بجوار وعد الصفحة، ووضع تجربة يمكن فهمها قبل التسجيل. ومن [Baselane](https://www.baselane.com/) أخذنا تحديد الجمهور العقاري أولًا، ثم عرض الفائدة العملية ومسار البدء. لا صور أو نصوص من هذين الموقعين.
- حدد [دليل هوية قيد](https://github.com/badroneai/ged/blob/fbb9fef/brand-exploration/brand-system-expansion/GUIDELINES.md) عقدة S2 وشارات الحالة المربعة. استُخدمت ملفات العلامة ذاتها، مع درجات [ألوان التطبيق](https://github.com/badroneai/ged/blob/fbb9fef/src/styles/tokens.css). [رسم العمارة](../src/components/home/Property.astro) من إنشاء هذه الصفحة. لم يُنقل أي مستند أو سجل مستأجر من التطبيق.
- رُوجع [رمز الريال لدى قيد](https://github.com/badroneai/ged/blob/fbb9fef/src/assets/sama-sar-symbol.svg) بمقارنة بيانات مساري الرسم. قيمة SHA-256 لسطرَي `d` المفصولين بأسطر جديدة في كلا المصدرين هي `8b90dade5b310a539a5e7e8cb3504e80914b07ba96100c2e4d24deffcb78545e`.
- الخطان من [مكتبة تصميم إلكسار](https://github.com/badroneai/elixar-command-center/tree/codex/elixar-standard/packages/design-os/fonts/web) مع [ترخيص IBM Plex Sans Arabic](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/OFL.txt) المرفق في [المستودع](../public/fonts/OFL.txt).
- من [ميثاق التصميم 80](https://github.com/badroneai/elixar-command-center/blob/codex/elixar-standard/80_DESIGN_OS_MISSION_CHARTER_V1.md) و[دليل التشغيل 81](https://github.com/badroneai/elixar-command-center/blob/codex/elixar-standard/81_DESIGN_OS_RUNBOOK_V1.md) طُبّقت مبادئ أصل العلامة وبيان مصدر المحتوى واختبار المخرجات. الأدلة هنا تخص بناء Astro واختبار الصفحة القائمة. لم يُشغّل مولّد الكتالوج أو تُدّعَ شهادة بوابته.
- بقي [ضابط وعود الهبوط 28](https://github.com/badroneai/elixar-command-center/blob/codex/elixar-standard/28_QAYD_LANDING_SURFACE.md) حاكمًا. مصدر التسعير والبدء [صفحة المرحلة التجريبية](https://github.com/badroneai/qaydalaqar-landing/blob/56f1543/src/pages/pricing.astro) و[الأسئلة الأصلية](https://github.com/badroneai/qaydalaqar-landing/blob/56f1543/src/components/Faq.tsx). لا عرض سعر أو خطة جديدة أو شرط بطاقة أو ربط بمنصة إيجار. بقيت روابط التسجيل والدخول كما هي، ولم تُتبع في الاختبارات.

## بطاقتا المشاركة

تستخدم صفحتا الهبوط وحدهما [البطاقة العربية](../public/qayd-office-ar.png) و[البطاقة الإنجليزية](../public/qayd-office-en.png). أخذ [برنامج الالتقاط](../tests/share.cjs) لقطة لكل لغة مباشرة من بناء Astro في Chrome باستخدام الشعار والرسم والنصوص المحلية. تأكدت بصريًا من ظهور العنوان كاملًا. بلغ أصغر هامش مقاس 68 بكسل في الصورتين. لم تتغير الصورة القديمة أو إحالات الصفحات الـ46 الأخرى.

يتحقق اختبار البناء السادس من مقاس PNG الفعلي 1200 × 630 ومن وسمَي `og:image` و`twitter:image` والنص البديل في كل لغة. لم نختبر تخزين البطاقة المؤقت على أي منصة خارجية. لإعادة التوليد بعد البناء تُنفّذ الأوامر التالية

```sh
npm exec --yes --package=playwright@1.61.1 --package=axe-core@4.13.0 -c 'NODE_PATH="$(dirname "$(dirname "$(command -v playwright)")")" node tests/share.cjs'
npm run build && node --test tests/landing.test.mjs
```
