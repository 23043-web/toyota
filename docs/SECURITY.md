# Sécurité

- Seules les variables `NEXT_PUBLIC_*` non sensibles sont exposées au navigateur ; elles sont validées par Zod (`src/lib/env.ts`).
- `.env.local` n'est jamais versionné (`.gitignore`) ; `.env.example` ne contient que des noms de variables.
- La clé `service_role` Supabase n'est pas utilisée. Si elle devient nécessaire, elle restera côté serveur et son usage sera justifié ici.
- Autorisations : RLS PostgreSQL + vérification du rôle côté serveur pour chaque action sensible.
- Toute entrée externe est validée (Zod) avant usage ; les téléversements éventuels seront limités en type, taille et accès.
- Dépendances : `npm audit --audit-level=high` en CI, Trivy dans le scan Toyota.
