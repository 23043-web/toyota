# Stratégie de test

| Niveau | Outil | Emplacement | Commande |
|--------|-------|-------------|----------|
| Unitaire / composants | Vitest 5 + Testing Library + jsdom | `src/**/*.test.ts(x)` | `npm test` |
| Couverture | `@vitest/coverage-v8` (même version que Vitest) | `coverage/lcov.info` | `npm run test:coverage` |
| Bout en bout | Playwright (Chromium) | `e2e/*.spec.ts` | `npm run test:e2e` |
| Sécurité base de données (RLS) | SQL exécuté sur le projet Supabase, transaction annulée | `supabase/tests/*.test.sql` | `npx supabase db query --remote -f supabase/tests/profiles_rls.test.sql` |

Les tests RLS simulent un membre, un administrateur et un visiteur anonyme (`set local role` + claims JWT), vérifient chaque règle et se terminent par `rollback` : aucune donnée ne reste. Ils sont relancés après chaque migration. Le premier passage a détecté un vrai défaut (impossible de nommer le premier administrateur), corrigé par la migration `20261203201159`.

## Compatibilité avec l'usine qualité Toyota
Le runner officiel exécute `npm ci` puis `npm test -- --coverage --coverage.provider=v8 --coverage.reporter=lcov --coverage.reportOnFailure --coverage.reportsDirectory=<dir>`.
Le script `test` vaut donc `vitest run` afin de transmettre ces options. Vérifié localement : le fichier `lcov.info` est produit dans le dossier demandé.

## Règles
- On teste la logique métier, la validation, les autorisations et les parcours critiques ; pas de tests artificiels pour gonfler la couverture.
- Les composants serveur `async` sont couverts par Playwright (non supportés par Vitest).
- Objectif ≥ 60 % de couverture réelle (critère Toyota).
