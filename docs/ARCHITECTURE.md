# Architecture

## Principes

- **Un seul projet Next.js** : App Router, React Server Components par défaut et TypeScript strict.
- **Deux expériences, un même contenu** : la scène Three.js et le site éditorial ne se rendent pas mutuellement indispensables. Le contenu reste accessible sans WebGL et en mouvement réduit.
- **Logique métier hors des composants** : filtres, validation du catalogue, préférences et manifestes sont des fonctions pures testables dans `src/lib/` et `src/data/`.
- **Sécurité en profondeur** : Supabase Auth, claims vérifiés côté serveur, routes protégées et RLS ; masquer un bouton n’est jamais une protection.
- **Confidentialité par défaut** : le manifeste n’est pas envoyé à une API. Ses choix et la signature facultative ne quittent le navigateur que dans le lien explicitement partagé.

## Arborescence

```text
src/
  app/                    routes publiques, authentification, dashboard, santé
  components/
    museum/               entrée, galeries, archives, manifeste, visite guidée
    layout/               en-têtes et navigation applicative
    ui/                   contrôles accessibles réutilisables
  data/
    museum.ts             salles, frise et parcours
    archives.ts           catalogue documenté et projections balisées
  lib/
    archive-filters.ts    recherche, filtres et invariants éditoriaux
    manifesto.ts          sérialisation et validation des liens partagés
    motion.ts             préférence de mouvement réduit
    auth/                 session, connexion et redirections sûres
    resilience/           délais maximaux des dépendances
    observability/        journaux structurés sans données personnelles
    supabase/             clients et proxy de session
  three/                  scènes WebGL avec disposal explicite
  tests/setup.ts          harnais Vitest commun
public/
  images/                 médias locaux optimisés par Next Image
  NOTICE.txt              auteurs et licences
supabase/migrations/       schéma et RLS versionnés
e2e/                      parcours Playwright et axe-core
```

## Frontières d’exécution

- **Serveur** : pages, Server Actions, `/api/health`, vérification de session et journaux.
- **Client** : interactions du musée, préférences, filtres et manifeste.
- **Chargement différé** : les scènes 3D ne pénalisent pas la première peinture du contenu éditorial.
- **Repli** : une erreur de création WebGL active le site classique plutôt qu’un écran vide.

## Flux d’une requête authentifiée

Navigateur → proxy Supabase → claims vérifiés avec délai maximal → Server Component ou Server Action → validation Zod → PostgreSQL avec RLS.

## Versions clés

Next.js 16.5, React 19.3, Tailwind CSS 4.3, Three.js, Vitest 5.1 et Playwright 1.65. Node ≥ 22.12 ; le runner Toyota utilise Node 22.23. Le build webpack est choisi explicitement pour éviter le crash Turbopack Windows observé localement.
