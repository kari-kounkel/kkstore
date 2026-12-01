-- PHASE TWO APPROVAL REQUIRED: catalog administration and product images only.
-- Existing authenticated users gain NO access unless server-managed app_metadata.store_admin=true.
-- No hard-delete policy, no service key in the browser, no orders/POS/checkout changes.
begin;
alter table public.products enable row level security;
alter table public.categories enable row level security;
-- Preserve public original-product visibility; keep unpublished Amazon entries private.
drop policy if exists "Public can view live products" on public.products;
create policy "Public can view live products" on public.products for select to anon,authenticated
 using(status in ('live','coming_soon','preorder') and
       (product_source='kari' or (things_worth_keeping and twk_published and status='live')));
-- Separate operations: no ALL policy and no DELETE policy.
create policy "Store admin read products" on public.products for select to authenticated
 using ((select auth.jwt()->'app_metadata'->>'store_admin')='true');
create policy "Store admin add products" on public.products for insert to authenticated
 with check ((select auth.jwt()->'app_metadata'->>'store_admin')='true');
create policy "Store admin update products" on public.products for update to authenticated
 using ((select auth.jwt()->'app_metadata'->>'store_admin')='true')
 with check ((select auth.jwt()->'app_metadata'->>'store_admin')='true');
create policy "Store admin read categories" on public.categories for select to authenticated
 using ((select auth.jwt()->'app_metadata'->>'store_admin')='true');
create policy "Store admin add categories" on public.categories for insert to authenticated
 with check ((select auth.jwt()->'app_metadata'->>'store_admin')='true');
create policy "Store admin update categories" on public.categories for update to authenticated
 using ((select auth.jwt()->'app_metadata'->>'store_admin')='true')
 with check ((select auth.jwt()->'app_metadata'->>'store_admin')='true');
grant select on public.products,public.categories to anon;
grant select,insert,update on public.products,public.categories to authenticated;
-- Only product-images: public viewing remains; anonymous upload/overwrite ends.
drop policy if exists "product-images anon insert" on storage.objects;
drop policy if exists "product-images anon update" on storage.objects;
create policy "Store admin image insert" on storage.objects for insert to authenticated
 with check(bucket_id='product-images' and (select auth.jwt()->'app_metadata'->>'store_admin')='true');
create policy "Store admin image update" on storage.objects for update to authenticated
 using(bucket_id='product-images' and (select auth.jwt()->'app_metadata'->>'store_admin')='true')
 with check(bucket_id='product-images' and (select auth.jwt()->'app_metadata'->>'store_admin')='true');
commit;
