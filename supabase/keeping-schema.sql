-- REVIEWED RELEASE SQL ONLY. Not applied to production during preview development.
-- Extends the existing catalog. No new application, catalog, or paid service.
begin;
alter table public.products
  add column if not exists things_worth_keeping boolean not null default false,
  add column if not exists recommendation text not null default '',
  add column if not exists product_source text not null default 'kari',
  add column if not exists destination_url text,
  add column if not exists affiliate_verified boolean not null default false,
  add column if not exists image_authorized boolean not null default false,
  add column if not exists twk_published boolean not null default false;
alter table public.categories
  add column if not exists keeping_collection boolean not null default false,
  add column if not exists description text not null default '',
  add column if not exists sort_order integer not null default 0,
  add column if not exists featured boolean not null default false;
-- Constraints enforce the publication gate even for direct API writes.
alter table public.products add constraint keeping_source_check check(product_source in ('kari','amazon'));
alter table public.products add constraint keeping_publication_check check (
  not twk_published or coalesce((
    things_worth_keeping and status='live' and length(trim(recommendation))>0
    and image_authorized and (image_url ~ '^https://' or image_url ~ '^/assets/[a-zA-Z0-9_/-]+\.(png|jpg|jpeg|webp|gif)$') and cardinality(categories)>0
    and (product_source='kari' or (
      affiliate_verified and product_type='link' and price is null
      and destination_url ~ '^https://(www\.)?amazon\.com/([^/?#]+/)?(dp|gp/product)/[A-Za-z0-9]{10}(/[^?#]*)?\?'
      and destination_url ~ '[?&]tag=karikounkel06-20(&|#|$)'
      and destination_url !~ '[?&]tag=[^&#]*[?&]tag='
      and (length(destination_url)-length(replace(destination_url,'tag=','')))/4=1
    ))
  ), false)
);
create index if not exists products_keeping_order on public.products(sort_order,created_at)
  where things_worth_keeping and twk_published and status='live';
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
insert into public.categories(name,slug,keeping_collection,description,sort_order,featured) values
 ('Sacred Spaces','sacred-spaces',true,'For quiet corners, meaningful rituals, and making room for what matters.',10,true),
 ('The Inconvenient Mind','the-inconvenient-mind',true,'Companions for a mind that takes the scenic route.',20,false),
 ('Granny Kiki Approved','granny-kiki-approved',true,'A little practicality, a little delight, and plenty of heart.',30,false),
 ('The Creative Life','the-creative-life',true,'For making things, noticing things, and following an idea.',40,false),
 ('From My Own Pen','from-my-own-pen',true,'Books, words, and original creations from Kari.',50,false),
 ('Ridiculously Useful Things','ridiculously-useful-things',true,'The small things that make an ordinary day work better.',60,false)
on conflict(slug) do nothing;
commit;
