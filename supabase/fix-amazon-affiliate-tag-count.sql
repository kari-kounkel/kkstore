-- Count the exact query parameter, not dib_tag or ascsubtag. Preserve all other gates.
begin;
do $fix$
declare original text; corrected text;
begin
 select pg_get_constraintdef(oid) into original from pg_constraint
 where conrelid='public.products'::regclass and conname='keeping_publication_check';
 corrected := replace(original,
   $old$((length(destination_url) - length(replace(destination_url, 'tag='::text, ''::text))) / 4)$old$,
   $new$regexp_count(split_part(destination_url, '#', 1), '[?&]tag=')$new$);
 if corrected is null or corrected=original then raise exception 'Expected publication constraint not found'; end if;
 alter table public.products drop constraint keeping_publication_check;
 execute 'alter table public.products add constraint keeping_publication_check ' || corrected;
end $fix$;
commit;
