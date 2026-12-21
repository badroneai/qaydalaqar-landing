# قيد العقار | صفحة الهبوط

**مراجعة محلية · الجوال وأفق الرياض**

تعود المقدمة إلى تكوين الجوال التفاعلي مع ألوان عاجية وخضراء. كانت نسخة `50f0fd0` البيضاء هي السابقة. اعتمد ملفات المصدر الحالية ونتائج `output/playwright/skyline` عند إعادة الفحص. صور الجولة القديمة تحت `output/playwright` مؤرشفة.

[دليل تعديل الموقع والمظهر والمزايا](docs/SITE-STUDIO-21.md). تشترك ٤٨ صفحة في قالب واحد. تعرض [الرئيسية](docs/LANDING-STUDIO-21.md) مثالًا ببيانات افتراضية. العربية على `/` والإنجليزية على `/en/`، والصفحات الداخلية بالعربية. لم تُنشر هذه النسخة.

### أين تعيش الصفحة؟

| البند | التفاصيل |
|---|---|
| الأصل | [badroneai/qaydalaqar-landing](https://github.com/badroneai/qaydalaqar-landing) · الفرع المحلي `astra/qayd-landing-studio-21` · الأساس `050d994` |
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
├── config/             # site, features, capabilities
├── layouts/        # BaseLayout, BlogPost
├── components/     # home/Landing, Hero, PageIntro, Shelf, Contents…
├── pages/          # كل صفحات الموقع
├── content/blog/   # مقالات MDX
└── styles/         # theme.css, landing.css, inside.css, overrides.css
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
