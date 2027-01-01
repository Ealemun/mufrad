-- Mufrad — l'idée portée par une racine, modifiable depuis l'application.
-- À exécuter une fois dans l'éditeur SQL du projet, après 0003_ajout_de_mots.sql. Non encore exécuté.
-- Sans lui, l'application fonctionne : l'idée reste celle du fichier js/lexique.js et l'envoi d'une
-- nouvelle idée affiche un message d'erreur.
--
-- Une idée corrigée est une ligne de la table des corrections : l'élément vaut « racine: » suivi des lettres
-- (par exemple « racine:ن ظ ر ») et le champ vaut « sens ». Les règles d'accès ne changent pas :
-- un contributeur publie tout de suite, les autres envoient une recommandation.

begin;

alter table public.corrections drop constraint corrections_champ_check;
alter table public.corrections add constraint corrections_champ_check
  check (champ in ('arabe', 'translitteration', 'traduction', 'note', 'sens'));

commit;
