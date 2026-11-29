-- Public media bucket for profile / product image uploads (Vercel-safe).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'wishscout-media',
  'wishscout-media',
  true,
  3000000,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Anyone can view uploaded media.
drop policy if exists "Public read wishscout-media" on storage.objects;
create policy "Public read wishscout-media"
  on storage.objects
  for select
  to public
  using (bucket_id = 'wishscout-media');
