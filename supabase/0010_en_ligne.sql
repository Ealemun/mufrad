-- Mufrad — nombre de personnes en ligne, affiché en haut de l'application pour tout le monde.
-- À exécuter une fois dans l'éditeur SQL du projet, après 0007_statistiques.sql.
-- Sans lui, l'application fonctionne : la pastille « en ligne » n'apparaît simplement pas.
--
-- La table des événements n'est lisible que par les administrateurs. Cette fonction s'exécute avec les droits
-- du propriétaire (security definer) et ne renvoie qu'un nombre : jamais un appareil, une heure ni un événement.
-- Elle compte les appareils de la vraie version (sans les essais) dont le dernier événement date de moins de
-- 5 minutes et n'est pas une « pause » (envoyée quand on quitte l'application ou qu'on verrouille l'écran).
-- Ne comptent que les appareils qui acceptent la mesure.

create or replace function public.en_ligne() returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::integer from (
    select distinct on (appareil) type, quand
    from public.evenements
    where essai is null and quand > now() - interval '5 minutes'
    order by appareil, quand desc
  ) d
  where d.type <> 'pause';
$$;

revoke all on function public.en_ligne() from public;
grant execute on function public.en_ligne() to anon, authenticated;

notify pgrst, 'reload schema';
