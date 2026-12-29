-- ============================================================
-- YAMANO Real Estate — Supabase Storage setup (property images)
-- شغّل هذا الملف في: Supabase Dashboard > SQL Editor > New query > Run
-- ============================================================

-- 1) إنشاء bucket عام باسم yamano-images (الحد الأقصى 5MB، JPG/PNG/WebP فقط)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'yamano-images',
  'yamano-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- 2) سياسات RLS على storage.objects (RLS مفعّل افتراضياً على storage.objects)

-- قراءة عامة للصور داخل bucket yamano-images فقط
drop policy if exists "Public can read yamano-images" on storage.objects;
create policy "Public can read yamano-images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'yamano-images');

-- رفع الصور للمستخدمين المسجلين فقط (لوحة التحكم)
drop policy if exists "Authenticated can upload yamano-images" on storage.objects;
create policy "Authenticated can upload yamano-images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'yamano-images');

-- استبدال/تعديل الصور للمسجلين فقط
drop policy if exists "Authenticated can update yamano-images" on storage.objects;
create policy "Authenticated can update yamano-images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'yamano-images')
  with check (bucket_id = 'yamano-images');

-- حذف الصور للمسجلين فقط
drop policy if exists "Authenticated can delete yamano-images" on storage.objects;
create policy "Authenticated can delete yamano-images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'yamano-images');
