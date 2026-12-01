-- Books explicitly requested by Kari. Private drafts only.
-- No affiliate tag, image, price, personal endorsement or rating is invented.
insert into public.products (
 title,slug,description,product_type,status,price,stripe_account,
 categories,featured,sort_order,things_worth_keeping,twk_published,
 recommendation,product_source,destination_url,affiliate_verified,image_authorized,images
) values
 ('The Screwtape Letters — C. S. Lewis','amazon-the-screwtape-letters',
  'Book mentioned by Kari. Confirm edition, add Kari’s own recommendation and authorized image, and obtain the actual SiteStripe link before publishing. Distinct from Kari’s original Screwtape Revisited.','link','hidden',null,'KCO',array['books','sacred-spaces'],false,1000,true,false,'','amazon',null,false,false,'[]'::jsonb),
 ('The Hunger Games — Suzanne Collins','amazon-the-hunger-games',
  'Book mentioned by Kari. Edition, personal recommendation, authorized image, and verified account-generated affiliate link pending.','link','hidden',null,'KCO',array['books','the-creative-life'],false,1010,true,false,'','amazon',null,false,false,'[]'::jsonb),
 ('Catching Fire — Suzanne Collins','amazon-catching-fire',
  'Original Hunger Games trilogy. Edition, personal recommendation, authorized image, and verified account-generated affiliate link pending.','link','hidden',null,'KCO',array['books','the-creative-life'],false,1020,true,false,'','amazon',null,false,false,'[]'::jsonb),
 ('Mockingjay — Suzanne Collins','amazon-mockingjay',
  'Original Hunger Games trilogy. Edition, personal recommendation, authorized image, and verified account-generated affiliate link pending.','link','hidden',null,'KCO',array['books','the-creative-life'],false,1030,true,false,'','amazon',null,false,false,'[]'::jsonb),
 ('The Ballad of Songbirds and Snakes — Suzanne Collins','amazon-ballad-of-songbirds-and-snakes',
  'Hunger Games prequel. Edition, personal recommendation, authorized image, and verified account-generated affiliate link pending.','link','hidden',null,'KCO',array['books','the-creative-life'],false,1040,true,false,'','amazon',null,false,false,'[]'::jsonb),
 ('Sunrise on the Reaping — Suzanne Collins','amazon-sunrise-on-the-reaping',
  'The newer Hunger Games prequel identified from Scholastic’s series list. Edition, personal recommendation, authorized image, and verified account-generated affiliate link pending.','link','hidden',null,'KCO',array['books','the-creative-life'],false,1050,true,false,'','amazon',null,false,false,'[]'::jsonb)
on conflict(slug) do nothing
returning id,title,slug,status,twk_published;
