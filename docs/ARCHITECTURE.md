# Architecture

## Principes
- **Un seul projet Next.js** (App Router, TypeScript strict) : interface et logique serveur au même endroit. Pas d'Express, pas de second backend.
- **Supabase** (PostgreSQL, Auth ; Storage seulement si le sujet l'exige) via `@supabase/ssr` ; schéma géré par migrations SQL versionnées dans `supabase/migrations/`.
- **Logique métier hors des composants** : validation Zod partagée et services dans `src/lib/`, appelés par les Server Actions et Route Handlers.
- **Sécurité en profondeur** : RLS côté base + vérification des rôles côté serveur ; masquer un bouton n'est jamais une protection.

## Arborescence
```
src/
  proxy.ts               point d'entrée du proxy Next.js (ex-middleware) : garde de routes
  app/                   routes (Server Components par défaut)
    layout.tsx           langue fr, gabarit de titre « %s · KaizenFlow », lien « Aller au contenu »
    page.tsx             accueil public
    login/               page de connexion, formulaire client, Server Actions signIn / signOut
    dashboard/           page protégée
    not-found.tsx        page 404 en français
    error.tsx            limite d'erreur en français avec bouton « Réessayer »
  components/
    brand/               identité (colonne Andon)
    layout/              en-tête connecté (re-vérifie la session côté serveur)
    ui/                  composants réutilisables (champ, boutons, lien d'évitement)
  lib/
    env.ts               variables publiques validées (Zod)
    auth/                routes protégées, redirections sûres, session, connexion, messages d'erreur
    supabase/            client serveur (cookies de la requête) et rafraîchissement de session du proxy
    validations/         schémas Zod partagés (formulaire de connexion)
  tests/setup.ts         configuration Vitest
e2e/                     tests Playwright
supabase/
  migrations/            schéma SQL versionné (profils, rôles, RLS)
  tests/                 tests SQL des règles RLS
docs/                    documentation
```
`src/lib/services/` (logique métier) sera créé avec le sujet national : aucune fonctionnalité métier n'existe encore.

## Flux d'authentification (en place)
1. **Proxy** (`src/proxy.ts` → `lib/supabase/proxy.ts`) : à chaque requête, rafraîchit les cookies de session et vérifie le JWT avec `getClaims()`. `lib/auth/routes.ts` décide de la redirection : visiteur anonyme sur `/dashboard…` → `/login?next=<chemin + paramètres>` ; utilisateur connecté sur `/login` → `/dashboard`. Sans configuration valide, le proxy considère l'utilisateur comme non connecté (échec fermé).
2. **Connexion** : `login-form.tsx` (client) → Server Action `signIn` → `performSignIn` (`lib/auth/sign-in.ts`) : validation Zod, appel `signInWithPassword`, message d'erreur en français (`lib/auth/errors.ts`), puis redirection vers `next` filtré par `safeNextPath` (pas de redirection ouverte). Le mot de passe n'est jamais renvoyé à la page.
3. **Page protégée** : `SignedInHeader` relit l'utilisateur vérifié (`lib/auth/session.ts`) et redirige vers `/login` s'il manque : défense en profondeur en plus du proxy.
4. **Déconnexion** : Server Action `signOut` avec `scope: "local"`, qui efface les cookies même si le service d'authentification est injoignable.

## Flux d'une requête métier (cible, après le sujet)
Navigateur → Server Component / Server Action → validation Zod → service (`src/lib/services`) → client Supabase serveur (session de l'utilisateur) → PostgreSQL avec RLS.

## Versions clés
Next.js 16.5 (Turbopack, Cache Components), React 19.3, Tailwind CSS 4.3, Zod 4, Vitest 5.1, Playwright 1.65. Node ≥ 22.12 (l'image d'évaluation Toyota utilise Node 22.23).
