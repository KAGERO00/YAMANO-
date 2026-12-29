-- ============================================================
-- YAMANO Real Estate — ترقية السياسات للوضع القديم (كلمة المرور فقط)
-- شغّل هذا الملف مرة واحدة إذا كنت قد نفّذت schema.sql / storage.sql سابقاً.
-- الهدف: السماح لدور anon بالكتابة في listings و Storage حتى تعمل لوحة التحكم
-- المحمية بكلمة المرور (BROKER_CONFIG.adminPassword في app.js) بدون Supabase Auth.
-- ============================================================

-- 1) جدول public.listings
alter table public.listings enable row level security;

drop policy if exists "Public can read listings" on public.listings;
create policy "Public can read listings"
  on public.listings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated can insert listings" on public.listings;
create policy "Authenticated can insert listings"
  on public.listings
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated can update listings" on public.listings;
create policy "Authenticated can update listings"
  on public.listings
  for update
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated can delete listings" on public.listings;
create policy "Authenticated can delete listings"
  on public.listings
  for delete
  to anon, authenticated
  using (true);

-- 2) Storage bucket yamano-images (إن لم يكن موجوداً سيتم إنشاؤه)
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

drop policy if exists "Public can read yamano-images" on storage.objects;
create policy "Public can read yamano-images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'yamano-images');

drop policy if exists "Authenticated can upload yamano-images" on storage.objects;
create policy "Authenticated can upload yamano-images"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'yamano-images');

drop policy if exists "Authenticated can update yamano-images" on storage.objects;
create policy "Authenticated can update yamano-images"
  on storage.objects
  for update
  to anon, authenticated
  using (bucket_id = 'yamano-images')
  with check (bucket_id = 'yamano-images');

drop policy if exists "Authenticated can delete yamano-images" on storage.objects;
create policy "Authenticated can delete yamano-images"
  on storage.objects
  for delete
  to anon, authenticated
  using (bucket_id = 'yamano-images');
