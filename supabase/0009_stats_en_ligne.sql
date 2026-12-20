-- Mufrad — statistique « personnes en ligne en ce moment » pour l'écran Statistiques.
-- À exécuter une fois dans l'éditeur SQL du projet, après 0007_statistiques.sql.
-- Sans lui, l'application fonctionne : la case « en ligne » affiche simplement « — ».
--
-- Rien de nouveau n'est collecté : on regarde les événements déjà reçus, de la vraie version (sans les essais).
--   en_ligne     : appareils dont le dernier événement date de moins de 5 minutes et n'est pas une « pause »
--                  (l'application envoie « pause » quand on la quitte ou qu'on verrouille l'écran)
--   actifs_30min : appareils qui ont donné signe de vie dans les 30 dernières minutes
-- Limites : ne compte que les appareils qui acceptent la mesure ; quelqu'un qui lit sans toucher à rien
-- pendant plus de 5 minutes n'est plus compté.
-- Comme les autres vues, elle lit avec les droits de celui qui demande : seuls les administrateurs y voient quelque chose.

create or replace view public.stats_en_ligne with (security_invoker = true) as
  with dernier as (   -- le dernier événement de chaque appareil, sur la dernière demi-heure seulement (index sur « quand »)
    select distinct on (appareil) appareil, type, quand
    from public.evenements
    where essai is null and quand > now() - interval '30 minutes'
    order by appareil, quand desc
  )
  select count(*) filter (where quand > now() - interval '5 minutes' and type <> 'pause') as en_ligne,
         count(*) as actifs_30min
  from dernier;

revoke all on public.stats_en_ligne from anon;
grant select on public.stats_en_ligne to authenticated;

notify pgrst, 'reload schema';
