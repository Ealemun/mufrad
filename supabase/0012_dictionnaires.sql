-- Mufrad — « giga lien » vers les dictionnaires classiques : racine sur le mot, références précises, sources.
-- À exécuter une fois dans l'éditeur SQL du projet, APRÈS 0011 (ou 0010 si 0011 n'a pas été passée).
-- NON EXÉCUTÉ à ce jour : ne pas lancer sans l'accord de l'utilisateur.
--
-- Trois idées :
--   1) chaque mot porte une RACINE (3 ou 4 lettres arabes nues, ex. « سلم »), saisie ou vérifiée par un humain ;
--   2) une référence précise (auteur, ouvrage, édition, volume, page, citation courte) est une ligne séparée,
--      toujours une SUGGESTION tant qu'un relecteur ne l'a pas validée ;
--   3) les sources (Shamela, Hawramani, Ejtaal…) sont déclarées dans une table, pas en dur dans le code.
-- Aucune définition complète n'est stockée : la citation est plafonnée à 300 caractères.

begin;

-- 1) La racine du mot ------------------------------------------------------
-- Sur les mots ajoutés par les contributeurs (les 346 mots du cours ont leur racine dans js/lexique.js).
alter table public.mots add column if not exists racine text;
alter table public.mots add constraint mots_racine_check
  check (racine is null or racine ~ '^[ء-ي]{3,4}$');   -- lettres arabes nues, sans espace ni voyelle

-- La racine est aussi un champ corrigeable (proposition -> validation, comme les autres champs)
alter table public.corrections drop constraint if exists corrections_champ_check;
alter table public.corrections add constraint corrections_champ_check
  check (champ in ('arabe', 'translitteration', 'traduction', 'note', 'racine'));

-- 2) Les sources de dictionnaires -----------------------------------------
create table public.sources_dictionnaires (
  id text primary key,                               -- identifiant court : 'shamela', 'hawramani', 'ejtaal'
  nom text not null,
  ouvrage text not null default '',                  -- ce qu'on y trouve, en une ligne
  auteur text not null default '',
  edition text not null default '',
  mode_lien text not null check (mode_lien in ('racine', 'mot')),
  url_modele text not null,                          -- adresse avec {racine} ou {mot}, ex. https://shamela.ws/search?q={mot}
  conditions text not null default '',               -- robots.txt / conditions d'usage relevées
  actif boolean not null default true,
  ordre integer not null default 0,                  -- ordre d'affichage
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now()
);

alter table public.sources_dictionnaires enable row level security;
create policy "lire les sources" on public.sources_dictionnaires for select to anon, authenticated
  using (actif);
create policy "gerer les sources" on public.sources_dictionnaires for all to authenticated
  using (public.est_contributeur()) with check (public.est_contributeur());

-- Les trois sources retenues (Dozy et Wiktionnaire sont écartés)
insert into public.sources_dictionnaires (id, nom, ouvrage, mode_lien, url_modele, conditions, ordre) values
  ('hawramani', 'Arabic Lexicon (Hawramani)',
   '19 dictionnaires classiques : Lisān al-ʿArab, Ṣiḥāḥ, Qāmūs, Maqāyīs, Lane…',
   'racine', 'https://arabiclexicon.hawramani.com/search/{racine}', 'robots.txt : /search/ autorisé, /?s= non', 1),
  ('shamela', 'Maktabat al-Shāmila',
   'Recherche dans toute la bibliothèque (Lisān, Tāj al-ʿArūs, Muḥkam…)',
   'mot', 'https://shamela.ws/search?q={mot}', 'robots.txt autorise l''IA ; MCP mcp.shamela.ws sans clé', 2),
  ('ejtaal', 'Arabic Almanac (Ejtaal)',
   'Reproductions page par page : Lane, Lisān, Kazimirski, Belot, Wehr',
   'racine', 'https://ejtaal.net/aa/#Q={racine}', 'lien public, validation du professeur', 3)
on conflict (id) do nothing;

-- 3) Les références précises ----------------------------------------------
create table public.references_dictionnaires (
  id bigserial primary key,
  element text not null,                             -- identifiant du mot dans l'application : 'w12', 'u7-3', ou uuid d'un mot ajouté
  racine text,                                       -- recopiée au moment de la proposition, pour l'index
  source_id text references public.sources_dictionnaires (id),
  auteur text not null,                              -- ex. Ibn Manẓūr
  ouvrage text not null,                             -- ex. Lisān al-ʿArab
  edition text not null default '',                  -- ex. Dār Ṣādir, Beyrouth, 1414 h.
  volume text not null default '',
  page text not null default '',
  citation text not null check (length(citation) <= 300),  -- citation COURTE seulement, jamais une définition entière
  url text not null default '',
  etat public.etat not null default 'recommande',    -- 'recommande' = suggestion à valider ; 'publie' = validée
  motif text,
  propose_par uuid default auth.uid() references auth.users (id) on delete set null,
  propose_le timestamptz not null default now(),
  valide_par uuid references auth.users (id),
  valide_le timestamptz
);
create index references_par_element on public.references_dictionnaires (element, etat);
create index references_par_racine on public.references_dictionnaires (racine);

alter table public.references_dictionnaires enable row level security;
create policy "lire les references validees" on public.references_dictionnaires for select to anon, authenticated
  using (etat = 'publie' or propose_par = auth.uid() or public.est_contributeur());
create policy "proposer une reference" on public.references_dictionnaires for insert to authenticated
  with check (propose_par = auth.uid());
create policy "valider les references" on public.references_dictionnaires for update to authenticated
  using (public.est_contributeur()) with check (public.est_contributeur());

commit;
