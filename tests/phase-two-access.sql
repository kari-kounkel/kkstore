-- Read/write role verification only. All canary writes are rolled back.
begin;
set local role anon;
do $$begin
 begin
  insert into public.products(title,slug,status) values('Private permission test','phase-two-private-access-canary','hidden');
  raise exception 'Anonymous catalog insert unexpectedly allowed';
 exception when insufficient_privilege then null;
 end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claims','{"app_metadata":{},"user_metadata":{"store_admin":true}}',true);
do $$begin
 begin
  insert into public.products(title,slug,status) values('Private permission test','phase-two-private-access-canary','hidden');
  raise exception 'User-editable metadata granted admin access';
 exception when insufficient_privilege then null;
 end;
end$$;
select set_config('request.jwt.claims','{"app_metadata":{"store_admin":true}}',true);
do $$declare product_id uuid;begin
 insert into public.products(title,slug,status,things_worth_keeping,twk_published,product_source,product_type)
 values('PRIVATE ACCESS TEST — NOT CONTENT','phase-two-private-access-canary','hidden',true,false,'kari','physical_ship') returning id into product_id;
 update public.products set recommendation='PRIVATE ACCESS TEST — NOT CONTENT',categories=array['sacred-spaces'],
 image_url='https://karikounkel.shop/assets/keeping/the-daily-marble.png',image_authorized=true,featured=true,sort_order=-900,status='live',twk_published=true where id=product_id;
 if not exists(select 1 from public.products where id=product_id and twk_published and featured and sort_order=-900) then raise exception 'Admin publication/edit failed';end if;
 update public.products set twk_published=false,sort_order=900,status='hidden' where id=product_id;
 if not exists(select 1 from public.products where id=product_id and not twk_published and status='hidden') then raise exception 'Admin unpublish failed';end if;
 begin
  delete from public.products where id=product_id;
  if found then raise exception 'Permanent delete unexpectedly allowed';end if;
 exception when insufficient_privilege then null;
 end;
 insert into public.products(title,slug,status,product_source,product_type,things_worth_keeping,twk_published)
 values('PRIVATE DRAFT TEST — NOT CONTENT','phase-two-private-amazon-canary','live','amazon','link',true,false);
end$$;
select set_config('request.jwt.claims','{"app_metadata":{}}',true);
do $$begin
 if exists(select 1 from public.products where slug in ('phase-two-private-access-canary','phase-two-private-amazon-canary')) then raise exception 'Ordinary user can see private drafts';end if;
end$$;
reset role;
set local role anon;
do $$begin
 if exists(select 1 from public.products where slug in ('phase-two-private-access-canary','phase-two-private-amazon-canary')) then raise exception 'Anonymous user can see private drafts';end if;
end$$;
reset role;
rollback;
select 'Role checks passed; all canary writes rolled back. This is not a real Kari login test.' as result;
