# Déploiement

**Production : https://toyota-self.vercel.app**

Vercel héberge uniquement l'application Next.js. La qualité reste contrôlée par GitHub Actions, SonarCloud et la branche protégée.

## Configuration Vercel
| Élément | Valeur |
|---------|--------|
| Projet | `toyota` (compte `23043-web`) |
| Runtime | Node.js (fonctions serveur, proxy) |
| Variables (production et preview) | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` |

Aucune variable secrète n'est envoyée à Vercel : l'application n'utilise que la clé publique Supabase, et chaque requête s'exécute sous l'identité de l'utilisateur, soumise aux règles RLS.

## Déployer
```bash
vercel link --project toyota     # une fois
vercel deploy --prod
```

## Vérifications après déploiement (03/12/2026)
| Contrôle | Résultat |
|----------|----------|
| `/` et `/login` publics | HTTP 200, `lang="fr"` |
| `/dashboard` sans session | redirection 307 vers `/login?next=%2Fdashboard` |
| Mauvais mot de passe | refusé, message « Adresse e-mail ou mot de passe incorrect. » |
| Connexion avec un compte réel | arrivée sur `/dashboard`, e-mail affiché |
| Déconnexion | retour à `/login`, `/dashboard` de nouveau protégé |

## Supabase
- La connexion par mot de passe n'utilise aucune URL de redirection.
- Si des e-mails d'authentification sont activés plus tard (confirmation, réinitialisation), il faudra régler dans Supabase **Authentication → URL Configuration** : Site URL `https://toyota-self.vercel.app` et autoriser `http://localhost:3000/**`.
