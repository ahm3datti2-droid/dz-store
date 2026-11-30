# DZ store — Donia Zakaria | House of Fashion

الموقع الرسمي لبراند **DZ store — Donia Zakaria** (إنستجرام
[@doniazakariadz](https://www.instagram.com/doniazakariadz)) — موضة حريمي
محتشمة في مصر. الطلب عبر واتساب فقط على **01273210328**
([wa.me/201273210328](https://wa.me/201273210328))، ولا توجد أسعار منشورة —
السعر يُسأل عنه على واتساب.

- التقنية: Next.js 14 (App Router) + TypeScript + Tailwind CSS، عربي RTL،
  Mobile-first.
- الدومين المقترح: `www.doniazakariadz.store` (الأساسي)، مع حجز
  `doniazakariadz.com` وتحويله عليه لحماية البراند.
- الصفحات: الرئيسية (Winter 2027 + عرض Buy 2 Get 1 Free) · `/shop` بفلترة
  (نوع/مقاس/بحث) · `/product/[slug]` بطلب واتساب جاهز · `/collections` ·
  `/offers` · `/about` · `/contact` · `/shipping` · `sitemap.xml` و `robots.txt`.
- المنتجات: 12 منتجاً في `src/data/products.ts` مبنية على بوستات إنستجرام
  الحقيقية (فساتين ماكسي، أطقم، جاكيتات، كارديجان، جينز واسع) — بدون أسعار
  مخترعة وبدون صور مسروقة من إنستجرام؛ صور المنتجات حالياً Placeholders
  بتدرجات نظيفة حتى تصل الصور الحقيقية.

## تشغيل محلي

```bash
npm install
npm run dev
# http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## النشر — GitHub + Vercel (الحساب الحالي)

الريبو: **`dz-store`** تحت حساب GitHub **`ahm3datti2-droid`**، و Vercel على
تيم **`ahmed-8285`** (الحساب القديم — لا تستخدم حساباً جديداً).

### 1) إنشاء الريبو على GitHub (من المتصفح أولاً)

1. افتح github.com/new وسجّل دخول بحساب `ahm3datti2-droid`.
2. اسم الريبو: `dz-store` — Public — بدون README ولا .gitignore ولا License
   (الكود جاهز محلياً).
3. بعد الإنشاء، تأكد أن تطبيق GitHub (Meta Muse AI) ما زال مختاراً لريبو
   `dz-store` — إضافة ريبو جديد أحياناً تُسقط اختيار الريبو السابق، فراجع
   الإعدادات قبل الدفع.

### 2) الدفع من الجهاز

الدفع يتم عبر أداة GitHub الخاصة بـ Muse (لا توجد بيانات اعتماد Git محلية
على الجهاز، فلا تستخدم `git push` مباشرة):

```bash
github push-files --owner ahm3datti2-droid --repo dz-store --branch main \
  --message "DZ store — initial site: Next.js shop, WhatsApp orders, no prices" \
  --source-dir ~/workspace/donia-zakaria-store \
  --paths-file /tmp/dz-store-manifest.nul
```

- الملفات المرفوعة نص UTF-8 عادي (28 ملفاً، ~272KB) — لا ترسل الملفات
  Base64.
- `public/logo.jpg` ملف Binary ولا يرفع بهذه الأداة؛ الموقع الحي يستخدم
  `public/logo.svg` (نسخة Vector مطابقة). ارفع `logo.jpg` لاحقاً من متصفح
  GitHub إن احتجت الصورة الأصلية نفسها.
- `node_modules/` و `.next/` و `public/logo.jpg` مستثناة من الرفع.

أو بالـ Git التقليدي إن كانت بيانات الاعتماد مضبوطة على جهازك:

```bash
cd ~/workspace/donia-zakaria-store
git init
git add .
git commit -m "DZ store — initial site: Next.js shop, WhatsApp orders, no prices"
git branch -M main
git remote add origin https://github.com/ahm3datti2-droid/dz-store.git
git push -u origin main
```

### 3) الاستيراد في Vercel

1. افتح Vercel على تيم `ahmed-8285` → Add New → Project → Import من
   `ahm3datti2-droid/dz-store`.
2. Framework: Next.js (يُكتشف تلقائياً) — لا توجد متغيرات بيئة مطلوبة.
3. Deploy، ثم افتح رابط `*.vercel.app` وتأكد أن الرئيسية والمتجر وصفحة
   منتج تعمل.

### 4) ربط الدومين

في Vercel → Project → Settings → Domains: أضف `doniazakariadz.store`
و `www.doniazakariadz.store` واتبع تعليمات DNS عند مسجّل الدومين. كرر نفس
الخطوة لـ `doniazakariadz.com` وحوّله على `.store`.

## ما زال مطلوباً من العميلة قبل الإطلاق

- صور المنتجات الحقيقية (بدل الـ Placeholders).
- الأسعار — إن أرادت عرضها على الموقع (حالياً: «السعر عبر واتساب»).
- عنوان محل DONIA ومواعيده، وعنوان فرع القاهرة فور تأكيده.
- سعر الشحن لكل محافظة وسياسة الاستبدال الكاملة.
- نسخة عالية الجودة من اللوجو إن توفرت (الحالي `public/logo.svg` — نسخة
  Vector مطابقة للوجو الأصلي؛ وملف `public/logo.jpg` الأصلي موجود في نسخة
  المشروع المحلية فقط، لأنه ملف Binary ولا يُرفع عبر أداة GitHub).
