-- Mufrad — thème d'un mot ajouté hors manuel.
-- À exécuter une fois dans l'éditeur SQL du projet, après 0003_ajout_de_mots.sql. Non encore exécuté.
-- Sans lui, l'application fonctionne : les mots hors manuel vont tous dans la leçon « Divers » de l'unité
-- « Compléments », et le formulaire d'ajout ne propose pas de thème.

begin;

-- Chaîne vide : pas de thème (leçon « Divers »). Les thèmes reconnus sont ceux de THEMES, dans js/assemblage.js ;
-- un thème inconnu de l'application est lu comme « Divers ».
alter table public.mots add column theme text not null default '' check (length(theme) <= 30);

commit;
