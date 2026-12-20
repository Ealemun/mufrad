-- Mufrad — l'écran Statistiques affichait « canceling statement due to statement timeout ».
-- À exécuter une fois dans l'éditeur SQL du projet, après 0007_statistiques.sql.
-- Sans lui, l'application fonctionne : les vues qui dépassent le délai restent vides et sont nommées à l'écran.
--
-- Cause : la table des événements grossit chaque jour, et certaines vues la parcourent en entier.
-- Supabase coupe toute requête d'un compte connecté au bout de 8 secondes.
--   1. Délai porté à 30 secondes pour les comptes connectés (seuls les administrateurs lisent ces vues,
--      les autres requêtes de l'application sont toutes rapides : rien d'autre n'est affecté).
--   2. Un index sur les événements de la vraie version (sans les essais), qui sont les seuls lus par les vues.

begin;

alter role authenticated set statement_timeout = '30s';

create index if not exists evenements_vraie_version on public.evenements (type, quand) where essai is null;

commit;

-- Prise en compte immédiate du nouveau délai par l'interface de la base
notify pgrst, 'reload config';
