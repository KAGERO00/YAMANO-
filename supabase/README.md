# YAMANO Real Estate — إعداد Supabase (البيانات + الصور)

المشروع موقع ثابت (HTML/CSS/JS بدون build) ويدعم **Supabase** للعقارات وصور العقار:
- **قاعدة البيانات:** جدول `public.listings`
- **الصور:** Supabase Storage داخل bucket باسم `yamano-images` تحت المسار `listings/...`
- إذا لم تُضبط المفاتيح → يعمل الموقع تلقائياً في **الوضع المحلي الآمن** (`localStorage`) بما في ذلك معاينة الصور المرفوعة.

## 📁 الملفات

| الملف | الوصف |
|---|---|
| `supabase/schema.sql` | إنشاء جدول `public.listings` + الفهارس + سياسات RLS |
| `supabase/seed.sql` | إدخال العقارات الافتراضية الستة (101–106) مع ترجماتها |
| `supabase/storage.sql` | إنشاء bucket `yamano-images` + سياسات RLS للرفع/القراءة/الحذف |
| `supabase/README.md` | هذا الملف |

## 🚀 خطوات التنفيذ

### 1) قاعدة البيانات
1. افتح [Supabase Dashboard](https://supabase.com/dashboard) → مشروعك.
2. **SQL Editor** → **New query** → الصق `schema.sql` → **Run**.
3. **New query** → الصق `seed.sql` → **Run**.
4. **New query** → الصق `storage.sql` → **Run**.
   - (بديل يدوي لـ `storage.sql`: **Storage → Create bucket** باسم `yamano-images` مع تفعيل **Public bucket**، ثم **Policies** للسماح بـ `SELECT` للجميع و `INSERT/UPDATE/DELETE` للمسجلين فقط.)

### 2) إنشاء حساب المسؤول (Supabase Auth)
1. **Authentication** → **Users** → **Add user** → **Create new user**.
2. أدخل بريداً وكلمة مرور قوية، وفعّل **Auto Confirm User**.
   - مثال: `admin@yamano.ma`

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

> إذا تُركت القيم فارغة → الوضع المحلي الاحتياطي (لا يتعطل الموقع أبداً).

### 4) الدخول إلى لوحة التحكم
- اضغط **5 مرات على شعار الموقع** أعلى الصفحة.
- في وضع Supabase: **البريد الإلكتروني + كلمة المرور** (حساب Supabase Auth).
- في الوضع المحلي: كلمة المرور `yamano2026`.

## 🖼️ صور العقارات في لوحة التحكم
- زر **«📷 إضافة صور العقار»** يدعم اختيار صورة أو عدة صور (`JPG / PNG / WebP`، حد أقصى 5MB للصورة).
- في وضع Supabase تُرفع الصور إلى bucket `yamano-images` بمسار `listings/<unique>-<name>.<ext>`، ثم يُضاف رابط `publicUrl` إلى قائمة صور العقار.
- **الصورة الأولى** هي الصورة الرئيسية (Cover)؛ يمكن تعيين أي صورة كرئيسية بزر ★ أو إزالتها بزر ✕ قبل الحفظ.
- عند حفظ العقار تُخزَّن الروابط في `public.listings` (`image` = الرئيسية، `images` = كل الصور JSONB) — فتبقى الصور بعد إعادة التحميل والنشر على Vercel.
- زر **✏️ تعديل** بجانب كل عقار يملأ النموذج ببياناته وصوره لتعديلها وحفظها.
- زر **«استعادة البيانات التجريبية»** للتجربة فقط: يطلب تأكيداً ثم يعيد العقارات الستة الافتراضية ويحذف أي إضافات. في وضع Supabase يتطلب صلاحيات المدير المسجل.

## 🔑 الأمان
- `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` آمنان للنشر في كود الويب (الوصول محكوم بـ RLS).
- ⚠️ **لا تضع أبداً** `service_role key` في `config.js` أو `app.js` أو Git.
- سياسات `schema.sql`:
  - **الجميع (`anon`):** قراءة العقارات فقط.
  - **المسجلون (`authenticated`):** إضافة / تعديل / حذف.
- سياسات `storage.sql`:
  - **الجميع:** قراءة صور `yamano-images` فقط.
  - **المسجلون:** رفع / تعديل / حذف الصور.

## 🗄️ مخطط قاعدة البيانات
جدول `public.listings`:
`id, title, deal (sale/rent), status (available/sold), type, area, city, address, floor, furnished, price, size, rooms, baths, image, images (jsonb), features (jsonb), description, i18n (jsonb), created_at`

تطابق أسماء الحقول في `app.js` (باستثناء `created_at` ↔ `createdAt`).
