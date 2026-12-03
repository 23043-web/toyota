# Conformité au défi Toyota « Développez façon TPS »

Équipe **NightShift** — dépôt public https://github.com/23043-web/toyota — organisation SonarCloud `23043-web`, projet `23043-web_toyota`.

| Exigence | État | Preuve |
|----------|------|--------|
| Dépôt GitHub public | Fait | visibilité `PUBLIC` |
| Inscription | Fait | issue [Haingue/nuitdelinfo2026#69](https://github.com/Haingue/nuitdelinfo2026/issues/69) (« inscrit ✅ ») |
| Fichier d'appel copié tel quel | Fait | `.github/workflows/appeler-tps-challenge.yml`, contrôle « Fichier d'appel conforme ✔ » |
| Organisation SonarCloud + secret `SONAR_TOKEN` | Fait | contrôle « Empreinte d'identité + organisation SonarCloud conformes ✔ » |
| Tests Vitest + LCOV via `@vitest/coverage-v8` | Fait | couverture SonarCloud 92,3 % |
| Dépendances sans vulnérabilité critique/haute | Fait | Trivy : CRIT=0 HIGH=0, secrets=0 |
| Quality Gate vert | Fait | maintenabilité A, sécurité A, fiabilité A |
| ≥ 20 commits réguliers pendant la nuit | En cours | `git log` |
| Branche `main` protégée | En cours | voir `CI_CD.md` |
| Aucune exclusion de fichiers dans SonarCloud | Respecté | aucun fichier de configuration Sonar dans le dépôt |

## Journal Jidoka (défauts détectés et corrigés)
| Heure (UTC) | Défaut | Correction |
|-------------|--------|------------|
| 03/12 19:12 | Quality Gate rouge : 4 problèmes de sécurité dans `ci.yml` (scripts d'installation, `npx` à la demande) | `npm ci --ignore-scripts`, Playwright via la CLI verrouillée (commit `b64eb5e`) |
| 03/12 19:15 | 1 problème S7637 dans le fichier d'appel imposé (`quality.yml@v1` non épinglé par SHA) | Fichier non modifiable (hash vérifié) : problème marqué « Accepté » dans SonarCloud avec justification écrite ; nos propres actions épinglées par SHA (commit `cab027e`) |
| 03/12 19:20 | — | Quality Gate de retour au vert (rouge pendant environ 10 minutes) |

## Les quatre principes appliqués
- **Jidoka** : la CI arrête la ligne au premier défaut (lint, types, tests, build, audit) ; un Gate rouge est traité avant toute nouvelle fonctionnalité.
- **Kaizen** : chaque scan SonarCloud est revu ; corrections de sécurité et de maintenabilité en petits commits.
- **Heijunka** : petits commits réguliers tout au long de la nuit, pas de rush final.
- **Poka-yoke** : TypeScript strict, schémas Zod, redirections sûres, proxy qui refuse l'accès en cas de doute, contraintes SQL et RLS, tests automatisés.
