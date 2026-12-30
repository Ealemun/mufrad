-- Mufrad — synonymes alternatifs d'un mot : traductions équivalentes montrées sur sa fiche.
-- À exécuter une fois dans l'éditeur SQL du projet, après 0010_en_ligne.sql.
-- Nécessite la validation de l'utilisateur : script NON APPLIQUÉ à ce jour.
-- Sans cette table, l'application ne montre aucun synonyme et rien ne casse (dégradation propre) :
-- la lecture échoue doucement, comme pour les mots ajoutés tant que supabase/0003 n'était pas posé.

begin;

-- Synonymes alternatifs d'un mot : plusieurs lignes par mot, une traduction proposée par ligne.
-- Même circuit que les corrections et les mots ajoutés : un contributeur publie, les autres recommandent.
create table public.synonymes_alt (
  id uuid primary key default gen_random_uuid(),
  element text not null,                                     -- identifiant du mot (w01, x27, m-… d'un mot ajouté)
  valeur text not null check (length(trim(valeur)) > 0),     -- traduction alternative proposée
  auteur uuid not null default auth.uid() references auth.users (id) on delete cascade,
  etat public.etat not null default 'recommande',
  motif text,
  traite_par uuid references auth.users (id),
  traite_le timestamptz,
  cree_le timestamptz not null default now()
);
create index synonymes_alt_par_element on public.synonymes_alt (element, etat);

-- Comme pour les voix, les corrections et les mots ajoutés : l'auteur et l'état sont imposés par le serveur à la création
create trigger synonymes_alt_avant_creation before insert on public.synonymes_alt
for each row execute function public.imposer_etat();

alter table public.synonymes_alt enable row level security;

-- Tout le monde voit ce qui est publié ; chacun voit ses propres envois ; les contributeurs voient tout
create policy "lire les synonymes" on public.synonymes_alt for select to anon, authenticated
  using (etat = 'publie' or auteur = auth.uid() or public.est_contributeur());
create policy "proposer un synonyme" on public.synonymes_alt for insert to authenticated
  with check (auteur = auth.uid());
-- Les contributeurs acceptent ou refusent ; l'auteur peut seulement retirer son envoi
create policy "traiter les synonymes" on public.synonymes_alt for update to authenticated
  using (public.est_contributeur()) with check (public.est_contributeur());
create policy "retirer son synonyme" on public.synonymes_alt for update to authenticated
  using (auteur = auth.uid()) with check (auteur = auth.uid() and etat = 'retire');

commit;