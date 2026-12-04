# Stratégie de test

| Niveau | Outil | Emplacement | Commande |
|--------|-------|-------------|----------|
| Unitaire / composants | Vitest 5 + Testing Library + jsdom | `src/**/*.test.ts(x)` | `npm test` |
| Couverture | `@vitest/coverage-v8` (même version que Vitest) | `coverage/lcov.info` | `npm run test:coverage` |
| Bout en bout | Playwright (Chromium) | `e2e/*.spec.ts` | `npm run test:e2e` |
| Sécurité base de données (RLS) | SQL exécuté sur le projet Supabase, transaction annulée | `supabase/tests/*.test.sql` | `npx supabase db query --remote -f supabase/tests/profiles_rls.test.sql` |

Les tests RLS simulent un membre, un administrateur et un visiteur anonyme (`set local role` + claims JWT), vérifient chaque règle et se terminent par `rollback` : aucune donnée ne reste. Ils sont relancés après chaque migration. Le premier passage a détecté un vrai défaut (impossible de nommer le premier administrateur), corrigé par la migration `20261203201159`.

## Ce qui est couvert aujourd'hui
| Zone | Fichiers de test | Ce qui est vérifié |
|------|------------------|--------------------|
| Garde de routes | `src/lib/auth/routes.test.ts`, `src/lib/supabase/proxy.test.ts`, `src/proxy.test.ts` | redirection des visiteurs anonymes, refus des redirections ouvertes (`//`, `\`, caractères de contrôle), échec fermé sans configuration |
| Connexion | `src/lib/validations/auth.test.ts`, `src/lib/auth/sign-in.test.ts`, `src/lib/auth/errors.test.ts`, `src/app/login/*.test.ts(x)` | validation Zod, messages d'erreur en français, mot de passe jamais renvoyé, focus sur le premier champ en erreur |
| Session | `src/lib/auth/session.test.ts`, `src/lib/supabase/server.test.ts`, `src/components/layout/*.test.tsx` | utilisateur vérifié par `getClaims()`, re-vérification dans l'en-tête connecté |
| Configuration | `src/lib/env.test.ts` | variables publiques invalides ou absentes refusées |
| Pages et composants | `src/app/*.test.tsx`, `src/components/**/*.test.tsx` | langue, titres, page 404, limite d'erreur, lien « Aller au contenu », champs accessibles |
| Parcours réels (navigateur) | `e2e/home.spec.ts`, `e2e/auth.spec.ts` | accueil en français, redirection de `/dashboard` vers `/login`, erreurs du formulaire vide, identifiants refusés par le vrai Supabase |
| Base de données | `supabase/tests/profiles_rls.test.sql` | règles RLS de `profiles` pour un membre, un administrateur et un visiteur anonyme |

Le test E2E qui contacte Supabase est ignoré (`test.skip`) quand `NEXT_PUBLIC_SUPABASE_URL` n'est pas défini ; la CI le lance avec les variables du dépôt.

## Compatibilité avec l'usine qualité Toyota
Le runner officiel exécute `npm ci` puis `npm test -- --coverage --coverage.provider=v8 --coverage.reporter=lcov --coverage.reportOnFailure --coverage.reportsDirectory=<dir>`.
Le script `test` vaut donc `vitest run` afin de transmettre ces options. Vérifié localement : le fichier `lcov.info` est produit dans le dossier demandé.

## Règles
- On teste la logique métier, la validation, les autorisations et les parcours critiques ; pas de tests artificiels pour gonfler la couverture.
- Les composants serveur `async` sont couverts par Playwright (non supportés par Vitest).
- Objectif ≥ 60 % de couverture réelle (critère Toyota).
