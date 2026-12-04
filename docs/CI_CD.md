# CI/CD

## Workflows
| Fichier | Rôle | Déclencheur |
|---------|------|-------------|
| `.github/workflows/ci.yml` | Pipeline équipe : `npm ci` → lint → typecheck → tests + couverture → build → `npm audit --audit-level=high` ; puis e2e Playwright dans l’image officielle `mcr.microsoft.com/playwright` (navigateur préinstallé, sans apt) | PR et push sur `main` |
| `.github/workflows/appeler-tps-challenge.yml` | Fichier d'appel officiel Toyota (conformité, tests, SonarCloud, Trivy, rythme). **Copié tel quel depuis le bot d'inscription, jamais modifié.** | push sur `main` |

## Points imposés par l'usine qualité Toyota (lus dans son code source)
- Gestionnaire détecté par lockfile : on n'utilise que npm (`package-lock.json` versionné).
- Clé de projet SonarCloud : `<owner>_<repo>`. Aucun `sonar-project.properties`, aucune exclusion ajoutée par l'équipe.
- Trivy analyse les vulnérabilités HIGH/CRITICAL du lockfile : `npm audit` en CI détecte la même classe de défauts plus tôt.

## Déploiement
Vercel (hébergement uniquement) — voir [`DEPLOYMENT.md`](DEPLOYMENT.md).
