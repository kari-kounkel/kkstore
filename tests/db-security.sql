\set ON_ERROR_STOP on
-- Owner seeds an original and an Amazon draft, then tests as real unprivileged roles.
insert into products(title,slug,status) values('Original','original','live');
insert into products(title,slug,status,product_source) values('Private draft','draft','live','amazon');
set role anon;
do $$begin
 if (select count(*) from products) <> 1 then raise exception 'Anon can see Amazon draft'; end if;
 begin
  insert into products(title,slug) values('Attack','attack');
  raise exception 'Anon insert was allowed';
 exception when insufficient_privilege then null;
 end;
 begin
  insert into storage.objects(bucket_id,name) values('product-images','attack');
  raise exception 'Anon image upload allowed';
 exception when insufficient_privilege then null;
 end;
end$$;
reset role;
set role authenticated;
select set_config('request.jwt.claims','{"app_metadata":{},"user_metadata":{"store_admin":true}}',false);
do $$begin
 begin
  insert into products(title,slug) values('Attack','attack');
  raise exception 'User metadata granted admin access';
 exception when insufficient_privilege then null;
 end;
 if (select count(*) from products) <> 1 then raise exception 'Nonadmin sees draft'; end if;
end$$;
select set_config('request.jwt.claims','{"app_metadata":{"store_admin":true}}',false);
do $$begin
 if (select count(*) from products) <> 2 then raise exception 'Admin cannot read drafts'; end if;
end$$;
insert into products(title,slug,things_worth_keeping,twk_published,recommendation,status,image_url,image_authorized,categories,product_source,destination_url,affiliate_verified,product_type)
 values('Amazon test','amazon-test',true,true,'My recommendation','live','https://example.com/photo.jpg',true,array['sacred-spaces'],'amazon','https://www.amazon.com/dp/B000123456?tag=karikounkel06-20',true,'link');
update products set title='Edited original' where slug='original';
insert into categories(name,slug,keeping_collection) values('Admin collection','admin-collection',true);
insert into storage.objects(bucket_id,name) values('product-images','authorized-photo');
do $$begin
 begin
  update products set destination_url='https://amazon.com.evil.test/dp/B000123456?tag=karikounkel06-20' where slug='amazon-test';
  raise exception 'Fake host was allowed';
 exception when check_violation then null;
 end;
 begin
  update products set destination_url='https://amazon.com/dp/B000123456?tag=wrong-20' where slug='amazon-test';
  raise exception 'Wrong tag allowed';
 exception when check_violation then null;
 end;
 begin
  update products set image_url=null where slug='amazon-test';
  raise exception 'Missing photograph allowed';
 exception when check_violation then null;
 end;
 begin
  update products set image_authorized=false where slug='amazon-test';
  raise exception 'Unlicensed photograph allowed';
 exception when check_violation then null;
 end;
end$$;
reset role;
set role anon;
do $$begin
 if (select count(*) from products) <> 2 then raise exception 'Anon cannot read published keeper'; end if;
end$$;
reset role;
select 'Database publication and RLS tests passed' as result;
