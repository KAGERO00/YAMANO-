# YAMANO Real Estate — إعداد Supabase (البيانات + الصور)

المشروع موقع ثابت (HTML/CSS/JS بدون build) ويدعم **Supabase** للعقارات وصور العقار:
- **قاعدة البيانات:** جدول `public.listings`
- **الصور:** Supabase Storage داخل bucket باسم `yamano-images` تحت المسار `listings/...`
- إذا لم تُضبط المفاتيح → يعمل الموقع تلقائياً في **الوضع المحلي الآمن** (`localStorage`) بما في ذلك معاينة الصور المرفوعة.

## 📁 الملفات

| الملف | الوصف |
|---|---|
| `supabase/schema.sql` | إنشاء جدول `public.listings` + الفهارس + سياسات RLS |
| `supabase/cleanup-demo-listings.sql` | حذف العقارات التجريبية القديمة (101–106) إن كانت موجودة |
| `supabase/storage.sql` | إنشاء bucket `yamano-images` + سياسات RLS للرفع/القراءة/الحذف |
| `supabase/password-admin-policies.sql` | ترقية السياسات للمشاريع المُنشأة سابقاً (سماح `anon` بالكتابة للوحة المحمية بكلمة المرور) |
| `supabase/README.md` | هذا الملف |

## 🚀 خطوات التنفيذ

### 1) قاعدة البيانات
1. افتح [Supabase Dashboard](https://supabase.com/dashboard) → مشروعك.
2. **SQL Editor** → **New query** → الصق `schema.sql` → **Run** (المشروع نظيف بدون أي عروض تجريبية).
3. **New query** → الصق `cleanup-demo-listings.sql` → **Run** (لحذف العقارات التجريبية 101–106 إن كانت أُضيفت سابقاً).
4. **New query** → الصق `storage.sql` → **Run**.
   - (بديل يدوي لـ `storage.sql`: **Storage → Create bucket** باسم `yamano-images` مع تفعيل **Public bucket**، ثم **Policies** للسماح بـ `SELECT` للجميع و `INSERT/UPDATE/DELETE` للجميع.)
- **إذا كنت نفّذت `schema.sql` و `storage.sql` من قبل**: شغّل فقط `password-admin-policies.sql` + `cleanup-demo-listings.sql` (بدون حذف إعلاناتك الحقيقية).

### 2) كلمة مرور لوحة التحكم (بدون Supabase Auth)
- الدخول للوحة يبقى كما كان: **5 ضغطات على شعار الموقع + كلمة المرور** الموجودة في `BROKER_CONFIG.adminPassword` داخل `app.js` (القيمة الافتراضية `yamano2026` — لم تتغيّر).
- لا حاجة لإنشاء مستخدم في **Authentication → Users** ولا لأي بريد إلكتروني.

### 3) ربط الموقع بالمشروع (متغيرات بيئة)

يقرأ الموقع الإعدادات من `config.js` الذي يُولَّد تلقائياً بواسطة `scripts/build-config.js` من متغيرات البيئة:

| المتغير | الوصف |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL (Project Settings → API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key (Project Settings → API) |
| `NEXT_PUBLIC_ADMIN_EMAIL` | (اختياري) بريد حساب المسؤول |

**على Vercel:**
1. Project → **Settings** → **Environment Variables**.
2. أضف المتغيرات الثلاثة أعلاه.
3. أعد النشر (Redeploy) — سيشغّل Vercel تلقائياً `node scripts/build-config.js` (مضبوط في `vercel.json`) لتوليد `config.js`.

**محلياً:**
- إمّا أضف المتغيرات في ملف `.env` داخل جذر المشروع (مستثنى من Git):
  ```bash
  NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
  NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
  NEXT_PUBLIC_ADMIN_EMAIL=admin@yamano.ma
  ```
  ثم شغّل `node scripts/build-config.js`.
- أو عدّل `config.js` يدوياً.

> إذا لم تُضبط متغيرات البيئة → يستخدم `build-config.js` القيم الإنتاجية الافتراضية:
> `NEXT_PUBLIC_SUPABASE_URL=https://vfdiplgchjbzbfmfbkuy.supabase.co` ومفتاح `publishable` المرفق في السكربت/`config.js`.

### 4) الدخول إلى لوحة التحكم
- اضغط **5 مرات على شعار الموقع** أعلى الصفحة.
- أدخل **كلمة المرور فقط**: `yamano2026` (أو القيمة المعدّلة في `BROKER_CONFIG.adminPassword`).
- نفس كلمة المرور تعمل في الوضع المحلي وفي وضع Supabase (بدون بريد إلكتروني).

## 🖼️ صور العقارات في لوحة التحكم
- زر **«📷 إضافة صور العقار»** يدعم اختيار صورة أو عدة صور (`JPG / PNG / WebP`، حد أقصى 5MB للصورة).
- في وضع Supabase تُرفع الصور إلى bucket `yamano-images` بمسار `listings/<unique>-<name>.<ext>`، ثم يُضاف رابط `publicUrl` إلى قائمة صور العقار.
- **الصورة الأولى** هي الصورة الرئيسية (Cover)؛ يمكن تعيين أي صورة كرئيسية بزر ★ أو إزالتها بزر ✕ قبل الحفظ.
- عند حفظ العقار تُخزَّن الروابط في `public.listings` (`image` = الرئيسية، `images` = كل الصور JSONB) — فتبقى الصور بعد إعادة التحميل والنشر على Vercel.
- زر **✏️ تعديل** بجانب كل عقار يملأ النموذج ببياناته وصوره لتعديلها وحفظها.
- لا توجد بيانات أو عروض تجريبية في الموقع؛ يعرض الموقع فقط الإعلانات الحقيقية الموجودة في جدول `public.listings`.

## 🔑 الأمان
- `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` آمنان للنشر في كود الويب (الوصول محكوم بـ RLS).
- ⚠️ **لا تضع أبداً** `service_role key` في `config.js` أو `app.js` أو Git.
- سياسات `schema.sql` / `password-admin-policies.sql`:
  - **الجميع (`anon`):** قراءة العقارات + إضافة / تعديل / حذف (لأن لوحة التحكم محمية بكلمة المرور في `app.js` فقط، بنفس مستوى النسخة القديمة).
  - **المسجلون (`authenticated`):** نفس الصلاحيات.
  - ⚠️ ملاحظة أمنية: بما أن `anon key` عام، فمن يملكه يستطيع نظرياً تعديل البيانات مباشرة عبر API متجاوزاً كلمة المرور. إذا أردت حماية أقوى لاحقاً يمكن تفعيل Supabase Auth.
- سياسات `storage.sql`:
  - **الجميع (`anon`):** قراءة صور `yamano-images` + رفع / تعديل / حذف الصور.
  - **المسجلون:** نفس الصلاحيات.

## 🗄️ مخطط قاعدة البيانات
جدول `public.listings`:
`id, title, deal (sale/rent), status (available/sold), type, area, city, address, floor, furnished, price, size, rooms, baths, image, images (jsonb), features (jsonb), description, i18n (jsonb), created_at`

تطابق أسماء الحقول في `app.js` (باستثناء `created_at` ↔ `createdAt`).
