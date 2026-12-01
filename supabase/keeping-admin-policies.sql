-- Pending explicit approval: live admin/RLS/storage access changes only.
begin;
alter table public.products enable row level security;
alter table public.categories enable row level security;
-- Existing public originals remain readable as before. Amazon drafts stay private.
drop policy if exists "Public can view live products" on public.products;
create policy "Public can view live products" on public.products for select to anon,authenticated
  using(status in ('live','coming_soon','preorder') and (product_source='kari' or (things_worth_keeping and twk_published)));
-- app_metadata is managed by an administrator, not by account holders.
create policy "Store admin products" on public.products for all to authenticated
  using ((select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true)
  with check ((select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true);
create policy "Store admin categories" on public.categories for all to authenticated
  using ((select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true)
  with check ((select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true);
grant select on public.products,public.categories to anon;
grant select,insert,update,delete on public.products,public.categories to authenticated;
-- Reuse product-images; remove anonymous upload/overwrite permissions.
drop policy if exists "product-images anon insert" on storage.objects;
drop policy if exists "product-images anon update" on storage.objects;
create policy "Store admin image insert" on storage.objects for insert to authenticated
  with check(bucket_id='product-images' and (select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true);
create policy "Store admin image update" on storage.objects for update to authenticated
  using(bucket_id='product-images' and (select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true)
  with check(bucket_id='product-images' and (select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true);
create policy "Store admin image delete" on storage.objects for delete to authenticated
  using(bucket_id='product-images' and (select (auth.jwt()->'app_metadata'->>'store_admin')::boolean) is true);
commit;
