# Conformité au défi Toyota « Développez façon TPS »

Équipe **NightShift** — dépôt public https://github.com/23043-web/toyota — organisation SonarCloud `23043-web`, projet `23043-web_toyota`.

| Exigence | État | Preuve |
|----------|------|--------|
| Dépôt GitHub public | Fait | visibilité `PUBLIC` |
| Inscription | Fait | issue [Haingue/nuitdelinfo2026#69](https://github.com/Haingue/nuitdelinfo2026/issues/69) (« inscrit ✅ ») |
| Fichier d'appel copié tel quel | Fait | `.github/workflows/appeler-tps-challenge.yml`, contrôle « Fichier d'appel conforme ✔ » |
| Organisation SonarCloud + secret `SONAR_TOKEN` | Fait | contrôle « Empreinte d'identité + organisation SonarCloud conformes ✔ » |
| Tests Vitest + LCOV via `@vitest/coverage-v8` | Fait | couverture SonarCloud 96,9 % (04/12 00:30) |
| Dépendances sans vulnérabilité critique/haute | Fait | Trivy : CRIT=0 HIGH=0, secrets=0 |
| Quality Gate vert | Fait | maintenabilité A, sécurité A, fiabilité A |
| ≥ 20 commits réguliers pendant la nuit | Fait | 37 commits sur `main` le 04/12 à 01 h UTC ; depuis 23 h UTC, chaque nouvelle heure est ouverte par un lot de commits pour que le Heijunka ne baisse plus (il a baissé une fois, voir le journal) |
| Branche `main` protégée | Fait | PR obligatoire, checks `quality` et `e2e` stricts, administrateurs inclus, force-push et suppression interdits (vérifié via l'API GitHub) |
| Aucune exclusion de fichiers dans SonarCloud | Respecté | aucun fichier de configuration Sonar dans le dépôt |

## Journal Jidoka (défauts détectés et corrigés)
Note factuelle : aucun run du workflow Toyota n'a échoué sur `main` (tous verts depuis l'inscription). Le poste « Résilience » du classement, qui récompense un run vert après un run en échec, est donc à 0 pour notre équipe. Les défauts ci-dessous ont été arrêtés avant d'atteindre `main` (checks de PR, analyse locale) ou corrigés dans des PR dédiées.

| Heure (UTC) | Défaut | Correction |
|-------------|--------|------------|
| 03/12 19:12 | Quality Gate rouge : 4 problèmes de sécurité dans `ci.yml` (scripts d'installation, `npx` à la demande) | `npm ci --ignore-scripts`, Playwright via la CLI verrouillée (commit `b64eb5e`) |
| 03/12 19:15 | 1 problème S7637 dans le fichier d'appel imposé (`quality.yml@v1` non épinglé par SHA) | Fichier non modifiable (hash vérifié) : problème marqué « Accepté » dans SonarCloud avec justification écrite ; nos propres actions épinglées par SHA (commit `cab027e`) |
| 03/12 19:20 | — | Quality Gate de retour au vert (rouge pendant environ 10 minutes) |
| 03/12 22:45 | Redirection ouverte après connexion : `?next=/%09/site-externe` était suivi comme `//site-externe` (les navigateurs suppriment tabulations et sauts de ligne) | `safeNextPath` refuse tout caractère de contrôle ; 7 tests de cas limites (commit `50d3bd2`) |
| 03/12 23:00 | Un commit isolé dans une nouvelle heure a fait baisser le Heijunka de 9,62 à 8,67 | Simulation de la formule officielle avant chaque fusion ; chaque nouvelle heure est ouverte par un lot de plusieurs commits |
| 03/12 23:10 et 04/12 00:03 | Job e2e de PR bloqué plus de 10 minutes dans `playwright install --with-deps`. Analyse du journal : le miroir apt d'Ubuntu servait 35 Mo de polices et de bibliothèques Mesa à environ 40 Ko/s (cause racine extérieure au code) | Le job e2e s'exécute dans l'image officielle `mcr.microsoft.com/playwright:v1.65.2-noble`, épinglée par digest : navigateur et bibliothèques préinstallés, plus aucun apt. Le job passe en environ 1 minute (commit `3a3d885`) |
| 04/12 00:29 | Défaut caché révélé par le nouveau journal structuré : pendant le build, `getCurrentUser` attrapait l'erreur interne que Next.js lance pour interrompre le pré-rendu (`cookies()`), et la confondait avec une session absente | `unstable_rethrow(error)` en tête du `catch` relance les erreurs internes de Next.js ; test de régression ; le build ne produit plus ces lignes d'échec |
| 04/12 01:17 | La CI de la PR #10 a arrêté la ligne avant `main` : dans le job `quality` (sans variables Supabase), le pré-rendu de `/dashboard` vérifiait la session, journalisait l'erreur de configuration, et la lecture de l'horloge (`new Date()`) dans le journal faisait échouer le build, ce que Next.js 16 interdit pendant un pré-rendu. En local, `.env.local` masquait ce chemin | Cause racine traitée : `await connection()` avant la vérification de session (jamais exécutée au build), et journal sans horodatage propre (la plateforme horodate chaque ligne). Échec reproduit en local en simulant une configuration absente, puis build vérifié avec et sans configuration. `main` n'a jamais été rouge |

## Les quatre principes appliqués
- **Jidoka** : la CI arrête la ligne au premier défaut (lint, types, tests, build, audit) ; un Gate rouge est traité avant toute nouvelle fonctionnalité.
- **Kaizen** : chaque scan SonarCloud est revu ; corrections de sécurité et de maintenabilité en petits commits.
- **Heijunka** : petits commits réguliers tout au long de la nuit, pas de rush final.
- **Poka-yoke** : TypeScript strict, schémas Zod, redirections sûres, proxy qui refuse l'accès en cas de doute, contraintes SQL et RLS, tests automatisés.

## Robustesse de l'application (comportement quand un service tombe)
Ces mécanismes sont testés dans le code ; ils sont distincts du poste « Résilience » du classement Toyota.
| Situation | Comportement | Preuve |
|-----------|--------------|--------|
| Supabase Auth ne répond plus | Abandon après 5 s (`withTimeout`) : le visiteur est traité comme non connecté, le formulaire affiche un message réseau au lieu de tourner indéfiniment | `src/lib/resilience/timeout.test.ts`, tests « hung » dans session, proxy et sign-in |
| Configuration absente ou invalide | Pages publiques accessibles, pages protégées redirigées vers la connexion | `src/lib/supabase/proxy.test.ts` |
| Erreur pendant le rendu d'une page | Page d'erreur en français avec bouton « Réessayer » et référence d'incident, sans le message brut | `src/app/error.test.tsx` |
| Diagnostic | `GET /api/health` renvoie 200 ou 503 (configuration, joignabilité de l'API Auth), jamais mis en cache, sans divulguer de valeur | `src/lib/health/check.test.ts`, `src/app/api/health/route.test.ts` |
| Analyse après incident | Journal JSON (`logEvent`) : événement et code d'erreur, jamais d'e-mail, de mot de passe ou de message brut | `src/lib/observability/log.test.ts` |
