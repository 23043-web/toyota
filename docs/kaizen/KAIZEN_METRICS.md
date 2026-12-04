# Métriques Kaizen

Relevés réels, horodatés (UTC, 4 décembre 2026). Machine locale Linux, 12 cœurs.
Pour reproduire : `npm run test:coverage`, `npm run lint`, `npm audit`.

## Qualité du code

| Relevé | Commit `main` | Fichiers de test | Tests | Instructions | Branches | Fonctions | Lignes | Lint | `npm audit` |
|--------|---------------|------------------|-------|--------------|----------|-----------|--------|------|-------------|
| 01:10 | `490f1c3` | 24 | 123 | 98,84 % | 100 % | 95,91 % | 98,70 % | 0 erreur | 0 vulnérabilité |
| 01:35 | `1001c9b` | 28 | 152 | 99,04 % | 100 % | 96,49 % | 98,94 % | 0 erreur | 0 vulnérabilité |
| 01:40 | branche PR #13 | 28 | 153 | 100 % | 100 % | 100 % | 100 % | 0 erreur | — |

## Durée des tests unitaires (référence pour K-03)

Mesurée sur `490f1c3`, 6 exécutions de `npx vitest run` :

| Mesure | Min | Max |
|--------|-----|-----|
| Durée Vitest | 11,3 s | 13,8 s |
| Temps réel (`time`) | 13,3 s | 16,3 s |
| Part « environment » (jsdom) | 70 % | 71 % |

## Flux de livraison

| Relevé | Branches poussées sans PR | Ancienneté |
|--------|---------------------------|------------|
| 01:38 | 7 | 40 à 60 min (règle : PR sous 10 min) |

## Comment ajouter un relevé
Une ligne par mesure réelle, avec le commit mesuré. Ne jamais recopier un chiffre non relancé.
