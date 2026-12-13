# قيد العقار | صفحة الهبوط

**ما الذي يراه صاحب المكتب؟** صفحة تعريف للمكاتب العقارية السعودية تعرض رحلة دفعة إيجار واحدة من رادار الصباح إلى تسجيل السداد. يمكن التنقل بين ثلاثة أوقات على بيانات افتراضية. لا يوجد اتصال بسجلات العملاء.

**الحالة والخطوة التالية** جولة DV 170 للصفحة الحقيقية في مستودعها. التعديل محلي للمراجعة، ولم ننشره على النطاق. يراجع بدر والغرفة [اللقطات ودليل B1–B10](docs/DV170-LANDING.md) قبل قرار مستقل للنشر. يقتصر التحديث الثنائي اللغة والمظهر على الهبوط في [العربية](http://127.0.0.1:4321/) و[الإنجليزية](http://127.0.0.1:4321/en/). تظل المقالات والأدلة وباقي الصفحات الحالية بالعربية.

### أين تعيش الصفحة؟

| البند | التفاصيل |
|---|---|
| الأصل | [badroneai/qaydalaqar-landing](https://github.com/badroneai/qaydalaqar-landing) · الفرع `codex/dv170-qayd-landing` · الأساس `56f1543` |
| الموقع | [qaydalaqar.com](https://qaydalaqar.com) · إعداد Vercel يستهدف `dist/` · التطبيق وحسابات المكاتب منفصلان في [ged](https://github.com/badroneai/ged) |
| البيانات | Astro ثابت. أرقام الجولة محلية في `src/components/Hero.astro`. يحفظ المتصفح اختيار المظهر في `qayd-theme` فقط. لا تتطلب الصفحة مفاتيح أو قاعدة بيانات |
| الهوية | «عقدة القيد» S2، حبر وورق وتركواز وذهب، IBM Plex Sans Arabic محليًا، ورمز الريال المعتمد. انظر [أسلوب الصفحة](src/styles/landing.css) |
| التراجع | محليًا، اعكس التزام الصفحة في فرع مراجعة مستقل عبر `git revert <landing-sha>`. عند نشر مستقبلي معتمد يمكن إعادة الإصدار السابق الموثّق في Vercel. لا ترحيل بيانات |

## تشغيل من نسخة نظيفة

اختُبر على Node.js 24 وnpm 11. في جذر المستودع شغّل

```sh
npm ci --ignore-scripts --no-audit --no-fund && npm run dev -- --host 127.0.0.1
```

## فحص بأمر واحد

```sh
npm run build && node --test tests/landing.test.mjs
```

يتحقق من مسارات الموقع واللغتين والبيانات المنظمة وروابط الحساب وحدود الإطلاق التجريبي. [دليل فحص المتصفح](docs/DV170-LANDING.md) يشرح إعادة تصوير الحالات وفحص التموضع والتفاعل.

## التقنية
- **Framework:** Astro 4.x (Static-first)
- **UI:** React 18 (Islands للعناصر التفاعلية فقط)
- **Styling:** TailwindCSS 3.x + @tailwindcss/typography
- **Content:** MDX للمدونة
- **Deploy:** Vercel

## البناء

```bash
npm run build
npm run preview  # معاينة الإنتاج محلياً
```

## هيكل المشروع

```
src/
├── layouts/        # BaseLayout, BlogPost
├── components/     # home/Landing, Hero, Navbar, FAQ, Footer…
├── pages/          # كل صفحات الموقع
├── content/blog/   # مقالات MDX
└── styles/         # landing.css, global.css
public/
├── favicon.svg
├── og-image.png
└── robots.txt
```

## إضافة مقال مدونة جديد

أنشئ ملف `.mdx` في `src/content/blog/` بهذا الشكل:

```mdx
---
title: "عنوان المقال"
description: "وصف مختصر للـ SEO"
pubDate: "2026-MM-DD"
author: "اسم الكاتب"
tags: ["تصنيف 1", "تصنيف 2"]
---

محتوى المقال هنا...
```

أعد البناء وراجع رابط المقال في المدونة وخريطة الموقع محليًا قبل أي قرار بالنشر.

## التطبيق الفعلي

التطبيق على: [app.qaydalaqar.com](https://app.qaydalaqar.com)  
Repo التطبيق: [badroneai/ged](https://github.com/badroneai/ged)

---

© 2026 قيد العقار
