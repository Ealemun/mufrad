-- Mufrad — refus d'une proposition avec motif obligatoire (corrections et mots ajoutés).
--
-- Nécessite la validation de l'utilisateur : CE SCRIPT N'A PAS ENCORE ÉTÉ EXÉCUTÉ.
--
-- Rien n'est ajouté aux tables : les colonnes « motif », « traite_par » et « traite_le »
-- existent déjà (0001 pour corrections, 0003 pour mots), et les politiques RLS
-- « traiter les corrections » / « traiter les mots » laissent déjà les contributeurs
-- écrire le motif avec l'état « refuse ». Ce script impose donc côté base ce que
-- l'application impose déjà côté interface : une proposition ne peut passer à l'état
-- « refuse » que munie d'un motif non vide, même en contournant l'application.
--
-- Emplacement du numéro : le 0011 est pris par la branche synonymes-alt
-- (0011_synonymes_alt.sql, non fusionnée) ; ce fichier est donc le 0012.
-- Les deux scripts ne touchent pas les mêmes objets : leur ordre d'exécution
-- respectif n'a pas d'importance.

begin;

-- Seule la bascule vers « refuse » est visée : les autres états (publie, retire),
-- les inserts et les mises à jour qui ne touchent pas l'état ne sont pas concernés.
create or replace function public_exiger_motif_refus() returns trigger
language plpgsql as $$
begin
  if new.etat = 'refuse' and (new.motif is null or length(trim(new.motif)) = 0) then
    raise exception 'un refus doit porter un motif';
  end if;
  return new;
end $$;

drop trigger if exists corrections_exige_motif on public.corrections;
create trigger corrections_exige_motif before update on public.corrections
for each row execute function public_exiger_motif_refus();

drop trigger if exists mots_exige_motif on public.mots;
create trigger mots_exige_motif before update on public.mots
for each row execute function public_exiger_motif_refus();

commit;