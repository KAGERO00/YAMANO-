# YAMANO Real Estate — إعداد Supabase

المشروع الآن **يدعم Supabase بشكل مدمج في `app.js`** مع الحفاظ على وضع العمل المحلي (`localStorage`) كخيار احتياطي عند عدم تعبئة الإعدادات أو إذا فشل تحميل مكتبة `supabase-js`.

## 📁 الملفات

| الملف | الوصف |
|---|---|
| `schema.sql` | إنشاء جدول `public.listings` + الفهارس + سياسات RLS |
| `seed.sql` | إدخال العقارات الافتراضية الستة (101–106) مع ترجماتها |
| `README.md` | هذا الملف |

## 🚀 خطوات التنفيذ (5 دقائق)

### 1) إنشاء الجدول والبيانات
1. ادخل إلى [Supabase Dashboard](https://supabase.com/dashboard) وافتح مشروعك.
2. من القائمة الجانبية: **SQL Editor** → **New query**.
3. انسخ محتوى `schema.sql` والصقه ثم اضغط **Run**.
4. افتح **New query** مرة أخرى، انسخ محتوى `seed.sql` والصقه ثم اضغط **Run**.
5. من **Table Editor** ستجد جدول `listings` مملوءاً بالعقارات الستة. ✅

### 2) إنشاء حساب المسؤول (Supabase Auth)
1. **Authentication** → **Users** → **Add user** → **Create new user**.
2. أدخل بريداً إلكترونياً وكلمة مرور قوية، وفعّل **Auto Confirm User**.
   - مثال: `admin@yamano.ma`

### 3) ربط الموقع بالمشروع
افتح `app.js` وعدّل `SUPABASE_CONFIG` في أعلى الملف:

```js
const SUPABASE_CONFIG = {
  url: 'https://xxxxx.supabase.co', // Project Settings > API > Project URL
  anonKey: 'eyJhbGciOi...',         // Project Settings > API > anon public key
  adminEmail: 'admin@yamano.ma',    // بريد حساب المسؤول (اختياري — يمكن كتابته في نافذة الدخول)
};
```

- إذا تركت `url` أو `anonKey` فارغين → يعمل الموقع بالوضع المحلي القديم (`localStorage` + كلمة المرور في الكود).
- إذا عبّأتهما → تُقرأ العقارات من Supabase، ولوحة التحكم تكتب مباشرة في قاعدة البيانات.

### 4) الدخول إلى لوحة التحكم
- اضغط **5 مرات على شعار الموقع** أعلى الصفحة.
- ستظهر نافذة الدخول: **البريد الإلكتروني + كلمة المرور** (حساب Supabase Auth).
- بعد الدخول يمكنك: إضافة عقار، تحديد كمباع/إرجاع، حذف، استعادة البيانات الافتراضية — وكلها تنعكس فوراً على قاعدة البيانات لجميع الزوار.

## 🔑 المفاتيح والأمان

- `Project URL` و `anon public key` آمنان للاستخدام في المتصفح (الوصول محكوم بسياسات RLS).
- ⚠️ **لا تضع أبداً** `service_role key` في `app.js` أو في Git.
- سياسات RLS الحالية:
  - **الجميع (`anon`):** قراءة العقارات فقط.
  - **المسجلون (`authenticated`):** إضافة / تعديل / حذف.
- في وضع Supabase لم تعد كلمة المرور `yamano2026` المكتوبة في الكود تُستخدم للدخول (تبقى فقط للوضع المحلي الاحتياطي).

## 🔄 كيف يعمل التكامل تقنياً؟

- تُحمَّل مكتبة `@supabase/supabase-js` من CDN في `index.html`.
- عند الإقلاع: `initSupabase()` → `syncListingsFromSupabase()` تجلب العقارات (`select * order by created_at desc`) وتحوّل الصفوف إلى بنية `app.js`.
- الإضافة/التعديل/الحذف/الاستعادة تتم عبر Supabase مباشرة، ولا تُكتب أي بيانات عقارات في `localStorage` في الوضع السحابي.
- حقول قاعدة البيانات تطابق حقول `app.js`، مع فرق واحد: `created_at` (ISO) ↔ `createdAt` (timestamp بالمللي ثانية).
- المفضلة ♥ واللغة تبقى محفوظة محلياً في متصفح الزائر (`localStorage`) — لا حاجة لحساب مستخدم للزوار.
