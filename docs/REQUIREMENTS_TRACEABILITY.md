# Matrice de traçabilité

| Exigence | Implémentation | Tests principaux | Statut |
|----------|----------------|------------------|--------|
| T-01 Tests + couverture LCOV | Vitest + `@vitest/coverage-v8` | `npm run test:coverage` → `coverage/lcov.info` | Fait |
| T-02 Dépôt public et CI | `ci.yml` + appel officiel Toyota | Checks `quality`, `e2e` et « TPS Challenge » | Fait |
| N-01 Récits contextualisés | `src/data/archives.ts`, cartels détaillés | `archive-filters.test.ts`, `ArchiveCollection.test.tsx` | Fait |
| N-02 Futurs explicitement fictifs | Nature `projection`, badge dédié, invariants temporels | Tests de validation et de rendu des badges | Fait |
| N-03 Sources et licences | Liens primaires, `public/NOTICE.txt`, crédits dans les cartels | Tests des liens, licences et absence de source inventée | Fait |
| N-04 Visite inclusive | Site classique, dialogues natifs, mouvement réduit, repli WebGL | Playwright clavier/mobile/WebGL + axe-core | Fait |
| N-05 Manifeste partageable | `manifesto.ts`, `ManifestoPanel.tsx` | Paramètres malveillants, neuf combinaisons, E2E de partage | Fait |
| N-06 Confidentialité | Aucun stockage serveur du manifeste ; signature facultative | Tests du domaine et parcours sans compte | Fait |
| S-01 Connexion | Formulaire accessible + Server Action | `sign-in.test.ts`, `login-form.test.tsx`, `e2e/auth.spec.ts` | Fait |
| S-02 Pages protégées | Proxy + revérification serveur | `proxy.test.ts`, `session.test.ts`, E2E | Fait |
| S-03 Pas de redirection ouverte | `safeNextPath` | `routes.test.ts` | Fait |
| S-04 Déconnexion | Server Action `signOut` | `actions.test.ts` | Fait |
| S-05 Dépendance lente ou indisponible | Délais maximaux, échec fermé, `/api/health` | Tests avec horloges simulées et réponses dégradées | Fait |
