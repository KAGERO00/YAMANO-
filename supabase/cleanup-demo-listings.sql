-- ============================================================
-- YAMANO Real Estate — حذف بيانات العرض التجريبية القديمة
-- شغّل هذا الملف مرة واحدة في: Supabase Dashboard > SQL Editor > New query > Run
-- يحذف العقارات التجريبية الستة (المعرفات 101–106) التي كان يضيفها seed.sql السابق.
-- الإعلانات الحقيقية التي أضفتها (المعرفات 107 فأكثر) لا تُحذف.
-- ============================================================

delete from public.listings
where id between 101 and 106;

-- (اختياري) التحقق من النتيجة:
-- select id, title, status from public.listings order by created_at desc;
