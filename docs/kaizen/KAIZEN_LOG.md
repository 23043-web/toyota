# Journal Kaizen (PDCA)

Une entrée par amélioration livrée. Seules les mesures réellement relevées figurent ici.

---

## K-01 — Squelette de chargement de `/login` non testé (PR #13)

- **Plan — problème :** le rapport lcov signale 2 fonctions et 2 lignes jamais exécutées, toutes dans `LoginFormSkeleton` (`src/app/login/page.tsx`), le fallback `Suspense` vu par l'utilisateur pendant le chargement du formulaire.
- **Cause racine (5 pourquoi) :**
  1. Pourquoi non couvert ? Le test ne rend que l'état chargé.
  2. Pourquoi ? Le formulaire est simulé par un composant synchrone.
  3. Pourquoi ? Simuler une suspension n'était pas un réflexe dans l'équipe.
  4. Pourquoi est-ce gênant ? Un squelette exposé aux lecteurs d'écran ou focalisable passerait inaperçu.
  5. Pourquoi pas vu en revue ? Aucun seuil de couverture ne signale la baisse (voir K-06).
- **Do :** test qui suspend le formulaire (`use()` sur une promesse jamais résolue) et vérifie que le squelette est `aria-hidden`, sans élément focalisable, et que le titre reste accessible.
- **Fichiers :** `src/app/login/page.test.tsx`.
- **Check :** lint, typecheck, `test:coverage` et build verts. Test de mutation : retirer `aria-hidden` fait échouer le test.
- **Mesure :** tests 152 → 153 ; instructions 99,04 → 100 % ; fonctions 96,49 → 100 % ; lignes 98,94 → 100 % ; branches 100 → 100 %.
- **Act — standard :** tout composant avec `Suspense` est testé dans ses deux états (chargé / en attente).
- **Reste à faire :** K-06 (empêcher le retour sous ce niveau).

## K-02 — Documentation CI périmée (PR #14)

- **Problème :** `docs/CI_CD.md` annonçait `DEPLOYMENT.md` « à venir » alors qu'il existe depuis la PR #3.
- **Cause racine :** la doc qui annonce un futur fichier n'est pas relue quand ce fichier arrive.
- **Do :** remplacement par un lien relatif. **Fichiers :** `docs/CI_CD.md`.
- **Check :** lien vérifié (fichier présent). Aucun code touché.
- **Act — standard :** ne pas écrire « à venir » dans la doc ; ouvrir une entrée de backlog à la place.
