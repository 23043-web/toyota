# Backlog Kaizen

Opportunités d'amélioration **constatées** (pas supposées), triées par impact / effort.
Chaque entrée garde sa preuve. Une entrée sort du backlog quand elle est vérifiée dans `KAIZEN_LOG.md`.

Échelle : impact H/M/B, effort S (< 30 min) / M (< 2 h) / L.

| ID | Constat (preuve) | Impact | Effort | Statut | Responsable |
|----|------------------|--------|--------|--------|-------------|
| K-01 | Seul code non testé : squelette `Suspense` de `/login` (lcov : 2 fonctions, 2 lignes à 0) | M | S | PR #13 | NightShift |
| K-02 | `docs/CI_CD.md` annonce `DEPLOYMENT.md` « à venir » alors qu'il existe | B | S | PR #14 | NightShift |
| K-03 | jsdom est recréé pour chaque fichier de test : « environment » = 64 à 71 % de la durée Vitest, alors que 10 fichiers `.ts` sur 24 n'utilisent pas le DOM | M | S | En attente d'accord (modification de `vitest.config.mts` refusée pour l'instant) | Coordinateur |
| K-04 | 7 branches poussées sans PR depuis 40 à 60 min (`test/e2e-*`, `test/*-edge-cases`) alors que la règle est « PR sous 10 min » : travail fini non livré (muda d'attente) | H | S | À signaler à l'équipe | Équipe |
| K-05 | Fichier non suivi `e2e/not-found.spec.ts` dans un poste local, doublon de la branche `test/e2e-not-found` | B | S | À supprimer après accord | NightShift |
| K-06 | `docs/TESTING_STRATEGY.md` fixe l'objectif à ≥ 60 % alors que la couverture réelle est de 99–100 % : le seuil ne protège contre aucune régression | M | S | Proposition : seuil Vitest `thresholds` aligné sur la mesure (accord coordinateur requis) | Coordinateur |

## Règles de priorisation
1. Ce qui casse ou bloque la livraison d'abord (Jidoka).
2. Puis ce qui fait perdre du temps à chaque exécution (muda récurrent).
3. Puis la dette visible (doc fausse, code non testé).
4. Jamais d'amélioration sans mesure avant/après.
