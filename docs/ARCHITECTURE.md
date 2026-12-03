# Architecture

## Principes
- **Un seul projet Next.js** (App Router, TypeScript strict) : interface et logique serveur au même endroit. Pas d'Express, pas de second backend.
- **Supabase** (PostgreSQL, Auth, Storage) via `@supabase/ssr` ; schéma géré par migrations SQL versionnées dans `supabase/migrations/`.
- **Logique métier hors des composants** : validation Zod partagée et services dans `src/lib/`, appelés par les Server Actions et Route Handlers.
- **Sécurité en profondeur** : RLS côté base + vérification des rôles côté serveur ; masquer un bouton n'est jamais une protection.

## Arborescence
```
src/
  app/               routes (Server Components par défaut)
  components/
    brand/           identité (colonne Andon)
    ui/              composants réutilisables
  lib/
    env.ts           variables publiques validées (Zod)
    supabase/        clients navigateur / serveur  (phase 2)
    services/        logique métier testable       (après sujet)
    validations/     schémas Zod partagés          (après sujet)
  tests/setup.ts     configuration Vitest
e2e/                 tests Playwright
supabase/migrations/ schéma SQL                      (phase 2)
docs/                documentation
```

## Flux d'une requête (cible)
Navigateur → Server Component / Server Action → validation Zod → service (`src/lib/services`) → client Supabase serveur (session de l'utilisateur) → PostgreSQL avec RLS.

## Versions clés
Next.js 16.5 (Turbopack, Cache Components), React 19.3, Tailwind CSS 4.3, Zod 4, Vitest 5.1, Playwright 1.65. Node ≥ 22.12 (l'image d'évaluation Toyota utilise Node 22.23).
