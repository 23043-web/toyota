# Musée des Réussites — NightShift

**Le musée des réussites de l’Humanité, 2006—2046.** Une expérience éditoriale et immersive en français, produite pendant la **Nuit de l’Info 2026** selon les principes du Toyota Production System.

**Application en ligne : https://toyota-self.vercel.app**

## Visiter

- **Entrée immersive** : portes et Grande Galerie Three.js, chargement différé et nettoyage complet des ressources WebGL.
- **Deux parcours équivalents** : visite 3D ou site éditorial complet, avec repli automatique si WebGL est indisponible.
- **Respect du visiteur** : préférence de mouvement réduit persistée, navigation clavier, lien d’évitement et visite guidée contrôlable.
- **Cabinet des preuves** : neuf archives sourcées, trois fictions explicitement identifiées, recherche insensible aux accents et filtres combinables.
- **Cartels documentés** : récit, héritage, source primaire, crédit et licence des images dans une boîte de dialogue native.
- **Manifeste pour 2046** : principe, geste et signature facultative transformés en lien partageable, sans compte ni stockage serveur.
- **Espace authentifié** : Supabase Auth, vérification serveur des claims, routes protégées et politiques RLS versionnées.

Aucune projection post-2026 n’est présentée comme un fait. Les crédits visuels et typographiques sont conservés dans [`public/NOTICE.txt`](public/NOTICE.txt).

## Stack

Next.js 16 · React 19 · TypeScript strict · Tailwind CSS 4 · Three.js · GSAP · Supabase · Zod · Vitest · Playwright · GitHub Actions · SonarCloud · Vercel

## Démarrage

Node.js **22.12 ou supérieur**.

```bash
npm ci
cp .env.example .env.local   # renseigner les valeurs Supabase
npm run dev                  # http://localhost:3000
```

Le serveur accepte les arguments Next habituels, par exemple `npm run dev -- --port 7100`.

## Fabriquer sans détériorer

| Commande | Rôle |
|----------|------|
| `npm run lint` | ESLint |
| `npm run typecheck` | Types de routes Next + TypeScript strict |
| `npm test` | Tests unitaires et composants |
| `npm run test:coverage` | Tests + rapport LCOV dans `coverage/lcov.info` |
| `npm run test:e2e` | Parcours Chromium, clavier, mobile, WebGL et axe-core |
| `npm run build` | Build de production webpack |
| `npm run audit` | Audit des dépendances |
| `npm run check` | Lint + types + couverture + build |

Sous Windows, si Vitest signale « failed to find the current suite » dans Git Bash, relancer depuis PowerShell. La CI Linux reste la référence.

## Livrer un changement

La branche `main` est protégée : aucun push direct, pas de force-push.

1. Créer une branche courte (`fix/…`, `feat/…`, `test/…`, `docs/…`).
2. Lancer `npm run check` et les parcours E2E concernés.
3. Ouvrir une Pull Request : les checks `quality` et `e2e` doivent passer.
4. Fusionner en **rebase** sans contourner les protections.
5. Vérifier ensuite le run « TPS Challenge » et le Quality Gate SonarCloud. Un rouge arrête la ligne : on corrige la cause avant de produire davantage.

Le fichier officiel `.github/workflows/appeler-tps-challenge.yml` conserve strictement l’identité NightShift générée à l’inscription.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Système visuel](docs/DESIGN_SYSTEM.md)
- [Stratégie de test](docs/TESTING_STRATEGY.md)
- [CI/CD](docs/CI_CD.md)
- [Sécurité](docs/SECURITY.md)
- [Conformité Toyota](docs/TOYOTA_COMPLIANCE.md)
- [Organisation de l’équipe](docs/TEAM_WORKFLOW.md)
- [Exigences et traçabilité](docs/REQUIREMENTS_TRACEABILITY.md)
- [Base de données](docs/DATABASE_SCHEMA.md)
- [Déploiement](docs/DEPLOYMENT.md)
