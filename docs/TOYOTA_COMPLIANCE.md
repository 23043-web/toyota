# Conformité au défi Toyota « Développez façon TPS »

| Exigence | État | Preuve |
|----------|------|--------|
| Dépôt GitHub public | À faire | — |
| Inscription (issue sur `Haingue/nuitdelinfo2026`) | À faire | — |
| Fichier d'appel copié tel quel dans `.github/workflows/` | À faire | — |
| Organisation SonarCloud + secret `SONAR_TOKEN` | À faire (compte du propriétaire) | — |
| Tests Vitest + LCOV via `@vitest/coverage-v8` | Fait | `vitest.config.mts`, `coverage/lcov.info` |
| ≥ 20 commits réguliers pendant la nuit | En cours | `git log` |
| Branche `main` protégée, merge bloqué si Quality Gate rouge | À faire | `gh api .../branches/main/protection` |
| Aucune exclusion de fichiers dans SonarCloud | Respecté | aucun fichier de configuration Sonar |

## Les quatre principes appliqués
- **Jidoka** : la CI arrête la ligne au premier défaut (lint, types, tests, build, audit) ; un défaut est corrigé avant toute nouvelle fonctionnalité.
- **Kaizen** : chaque scan SonarCloud est revu ; corrections de maintenabilité et de sécurité en petits commits.
- **Heijunka** : petits commits réguliers tout au long de la nuit, pas de rush final.
- **Poka-yoke** : TypeScript strict, schémas Zod, contraintes SQL et RLS, tests automatisés, branche protégée.
