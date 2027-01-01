-- Mufrad — durées réelles des exercices, tirées des statistiques d'usage (table « evenements », 0007_statistiques.sql).
-- Lecture seule : cette requête ne crée, ne modifie et ne supprime rien. À lancer dans l'éditeur SQL du projet,
-- connecté en administrateur. Elle renvoie un seul tableau : une ligne par mesure, avec le nombre de cas, la médiane
-- et les quartiles, en secondes.
--
-- À quoi servent les lignes (constantes de js/seance.js) :
--   seance / daily        s par réponse d'une révision, séance entière          -> T_REVOIR
--   seance / learn        s par élément appris dans une leçon                   -> T_MOT (mots) et T_LETTRE (alphabet)
--   grammaire / review    s par carte de grammaire revue                        -> T_CARTE
--   lecon de grammaire    durée entière de chaque leçon, par identifiant        -> T_PAGE et T_CARTE (coutRegle)
--   reponse               temps de réponse seul (sans la correction), par exercice : ce que coûte l'écriture au clavier
--   texte                 durée d'un texte avec ses questions (depuis la version Beta) -> T_TEXTE et T_QUESTION
--   etape du jour         durée réelle / durée prévue de chaque étape de la séance du jour (depuis la version Beta) :
--                         1 = estimation juste ; 1,3 = l'étape dure 30 % de plus qu'annoncé
-- Les versions d'essai sont écartées, sauf pour les deux dernières mesures, qui n'existent pour l'instant que là.

with e as (
  select type, detail, donnees, essai from public.evenements where quand > now() - interval '6 months'
),
mesures as (
  -- Séances de mots : durée par réponse, selon le genre de séance
  select 'seance, s par reponse' as mesure, detail as cle,
         (donnees->>'duree_s')::numeric / (donnees->>'rep')::numeric as v
  from e where type = 'seance_fin' and essai is null
    and (donnees->>'rep')::numeric > 0 and (donnees->>'duree_s')::numeric between 5 and 3600
  union all
  -- Leçons de mots : durée par élément appris (alphabet : leçons 101 à 199)
  select 'seance, s par element appris',
         detail || case when (donnees->>'l') ~ '^1[0-9][0-9]$' then ' (lettres)' else ' (mots)' end,
         (donnees->>'duree_s')::numeric / (donnees->>'appris')::numeric
  from e where type = 'seance_fin' and essai is null and detail in ('learn', 'jour')
    and (donnees->>'appris')::numeric > 0 and (donnees->>'duree_s')::numeric between 5 and 3600
  union all
  -- Grammaire : durée par question, selon le genre de séance (leçon ou révision)
  select 'grammaire, s par question', detail,
         (donnees->>'duree_s')::numeric / (donnees->>'q')::numeric
  from e where type = 'g_fin' and essai is null
    and (donnees->>'q')::numeric > 0 and (donnees->>'duree_s')::numeric between 5 and 3600
  union all
  -- Grammaire : durée entière de chaque leçon
  select 'lecon de grammaire, s en tout', donnees->>'l', (donnees->>'duree_s')::numeric
  from e where type = 'g_fin' and essai is null and detail = 'lesson'
    and (donnees->>'duree_s')::numeric between 5 and 3600
  union all
  -- Temps de réponse seul, par exercice et par état de l'élément (n : nouveau, d : dû, a : en avance)
  select 'reponse, s', (donnees->>'ex') || ' / ' || coalesce(donnees->>'etat', '?'), (donnees->>'ms')::numeric / 1000
  from e where type = 'reponse' and essai is null and (donnees->>'ms')::numeric between 300 and 120000
  union all
  select 'reponse de grammaire, s', coalesce(donnees->>'q', 'choix'), (donnees->>'ms')::numeric / 1000
  from e where type = 'g_reponse' and essai is null and (donnees->>'ms')::numeric between 300 and 120000
  union all
  -- Textes : durée entière, et durée rapportée au nombre de questions
  select 'texte, s en tout', detail, (donnees->>'duree_s')::numeric
  from e where type = 'texte_lu' and (donnees->>'duree_s')::numeric between 5 and 3600
  union all
  -- Séance du jour : durée réelle rapportée à la durée prévue, par étape et par objectif
  select 'etape du jour, reel / prevu', detail || ' / ' || coalesce(donnees->>'objectif', '?') || ' min',
         (donnees->>'reel_s')::numeric / (donnees->>'prevu_s')::numeric
  from e where type = 'jour_etape' and (donnees->>'prevu_s')::numeric > 0
  union all
  select 'etape du jour, s en tout', detail || ' / ' || coalesce(donnees->>'q', '?'), (donnees->>'reel_s')::numeric
  from e where type = 'jour_etape' and (donnees->>'prevu_s')::numeric > 0
)
select mesure, cle, count(*) as cas,
       round(percentile_cont(0.5) within group (order by v)::numeric, 1) as mediane,
       round(percentile_cont(0.25) within group (order by v)::numeric, 1) as quart_bas,
       round(percentile_cont(0.75) within group (order by v)::numeric, 1) as quart_haut
from mesures
group by mesure, cle
order by mesure, cas desc;
