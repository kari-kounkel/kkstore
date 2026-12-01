-- Kari requested this die-cut sticker and confirmed a $4 price.
-- No dimensions, materials or durability claims have been inferred.
insert into public.products (
 title,slug,description,price,product_type,status,stripe_account,
 image_url,images,categories,featured,sort_order,
 things_worth_keeping,twk_published,recommendation,product_source,image_authorized
) values (
 'Do It Your Own Dumb Way — Die-Cut Sticker','do-it-your-own-dumb-way-sticker',
 'A bright die-cut sticker with hot pink and turquoise lettering, yellow stars, and a white contour border. “Do it your own dumb way.”',
 4.00,'physical_ship','live','KCO',
 'https://karikounkel.shop/assets/product-studio/do-it-your-own-dumb-way-sticker.png',
 jsonb_build_array('https://karikounkel.shop/assets/product-studio/do-it-your-own-dumb-way-sticker.png'::text),
 array['stickers','the-inconvenient-mind','the-creative-life'],false,10,
 true,true,'A bright little reminder to do things your own way—with a healthy sense of humor.','kari',true
) on conflict(slug) do update set
 title=excluded.title,description=excluded.description,price=excluded.price,
 product_type=excluded.product_type,status=excluded.status,stripe_account=excluded.stripe_account,
 image_url=excluded.image_url,images=excluded.images,categories=excluded.categories,
 things_worth_keeping=excluded.things_worth_keeping,twk_published=excluded.twk_published,
 recommendation=excluded.recommendation,product_source=excluded.product_source,
 image_authorized=excluded.image_authorized,updated_at=now()
returning id,title,slug,price,status,product_type,twk_published;
