# Feuille de route Kaizen

## Le cycle (à appliquer à chaque amélioration)
1. **Plan :** un constat avec sa preuve (sortie d'outil, rapport lcov, mesure de temps) → entrée dans `KAIZEN_BACKLOG.md`.
2. **Do :** une branche courte, un commit par changement.
3. **Check :** `npm run check` (lint, types, tests + couverture, build) ; pour un test, vérifier qu'il échoue si l'on casse le code visé.
4. **Act :** mesure avant/après dans `KAIZEN_METRICS.md`, entrée dans `KAIZEN_LOG.md`, règle ajoutée ci-dessous si elle évite une récidive.

## Automatisation déjà en place (ne pas dupliquer)
La CI couvre déjà tests, lint, typecheck, couverture, build, `npm audit` et e2e (`ci.yml`) ; SonarCloud et Trivy sont exécutés par le workflow officiel Toyota. Voir `docs/CI_CD.md`.

## Prochaines étapes (décision du coordinateur)
| Étape | Pourquoi | Zone |
|-------|----------|------|
| K-06 : seuil `coverage.thresholds` dans `vitest.config.mts` (ex. 98 %) | Une baisse de couverture ferait échouer la CI au lieu de passer inaperçue | Config de test |
| K-03 : environnement `node` pour les tests `.ts`, `jsdom` pour les `.tsx` | ~70 % du temps de test est passé à créer jsdom | Config de test |
| K-04 : rappel « PR sous 10 min » au moment du push | 7 branches finies attendaient sans PR | Organisation |

## Standards issus des cycles
- Tout composant avec `Suspense` est testé dans ses deux états (K-01).
- Pas de « à venir » dans la doc : une entrée de backlog à la place (K-02).
- Pas de commit vide ni de test factice : chaque commit correspond à un changement vérifiable.
