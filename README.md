# KaizenFlow

Application web réalisée pendant la **Nuit de l'Info 2026**, développée selon les principes du Toyota Production System (défi « Développez façon TPS — Sécurité, Qualité, Kaizen »).

**Application en ligne : https://toyota-self.vercel.app**

> Le périmètre fonctionnel sera défini par le sujet national, dès sa publication. Voir [docs/NATIONAL_REQUIREMENTS.md](docs/NATIONAL_REQUIREMENTS.md).

## Stack
Next.js 16 (App Router, TypeScript strict) · Tailwind CSS 4 · Supabase (PostgreSQL, Auth) · Zod · Vitest + `@vitest/coverage-v8` · Playwright · GitHub Actions · SonarCloud · Vercel

## Démarrage
```bash
npm ci
cp .env.example .env.local   # puis renseigner les valeurs Supabase
npm run dev                  # http://localhost:3000
```
Node.js ≥ 22.12 requis.

## Qualité
| Commande | Rôle |
|----------|------|
| `npm run lint` | ESLint |
| `npm run typecheck` | Génération des types de routes + `tsc --noEmit` |
| `npm test` | Tests unitaires et composants (Vitest) |
| `npm run test:coverage` | Tests + rapport `coverage/lcov.info` |
| `npm run test:e2e` | Tests bout en bout (Playwright) |
| `npm run check` | Lint, types, tests + couverture, build |

## Documentation
- [Architecture](docs/ARCHITECTURE.md)
- [Système visuel](docs/DESIGN_SYSTEM.md)
- [Stratégie de test](docs/TESTING_STRATEGY.md)
- [CI/CD](docs/CI_CD.md)
- [Sécurité](docs/SECURITY.md)
- [Conformité Toyota](docs/TOYOTA_COMPLIANCE.md)
- [Organisation de l'équipe](docs/TEAM_WORKFLOW.md)
- [Exigences du sujet national](docs/NATIONAL_REQUIREMENTS.md)
- [Base de données](docs/DATABASE_SCHEMA.md)
- [Déploiement](docs/DEPLOYMENT.md)
