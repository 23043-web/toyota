# Matrice de traçabilité

| Exigence | Fonctionnalité | Fichiers principaux | Tests | Statut |
|----------|----------------|---------------------|-------|--------|
| T-01 Tests + couverture LCOV (Toyota) | Vitest + `@vitest/coverage-v8` | `vitest.config.mts` | `npm run test:coverage` → `coverage/lcov.info` | Fait |
| T-02 Dépôt public, CI | GitHub Actions `ci.yml` + fichier d'appel Toyota | `.github/workflows/` | exécutions CI vertes | Fait |
| T-03 Configuration sûre | Validation Zod des variables publiques | `src/lib/env.ts` | `src/lib/env.test.ts` | Fait |
| S-01 Connexion | Formulaire accessible + Server Action | `src/app/login/`, `src/lib/auth/sign-in.ts` | `sign-in.test.ts`, `login-form.test.tsx`, `e2e/auth.spec.ts` | Fait (Supabase à connecter) |
| S-02 Pages protégées | Proxy de session + revérification serveur | `src/proxy.ts`, `src/lib/supabase/proxy.ts`, `src/app/dashboard/page.tsx` | `proxy.test.ts`, `session.test.ts`, `e2e/auth.spec.ts` | Fait |
| S-03 Pas de redirection ouverte | `safeNextPath` | `src/lib/auth/routes.ts` | `routes.test.ts` | Fait |
| S-04 Déconnexion | Server Action `signOut` | `src/app/login/actions.ts` | `actions.test.ts` | Fait |
| N-xx Exigences du sujet national | _après réception du sujet_ | | | En attente |
