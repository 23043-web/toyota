# Matrice de traçabilité

| Exigence | Fonctionnalité | Fichiers principaux | Tests | Statut |
|----------|----------------|---------------------|-------|--------|
| T-01 Tests + couverture LCOV (Toyota) | Vitest + `@vitest/coverage-v8` | `vitest.config.mts` | `npm run test:coverage` → `coverage/lcov.info` | Fait |
| T-02 Dépôt public, CI | GitHub Actions `ci.yml` | `.github/workflows/ci.yml` | exécution CI | Fait (local) |
| T-03 Configuration sûre | Validation Zod des variables publiques | `src/lib/env.ts` | `src/lib/env.test.ts` | Fait |
| N-xx Exigences du sujet national | _après réception du sujet_ | | | En attente |
