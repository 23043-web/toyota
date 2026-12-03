# Schéma de base de données

PostgreSQL 17 hébergé par Supabase. Le schéma est entièrement décrit par les migrations versionnées de `supabase/migrations/` : aucune modification manuelle n'est faite dans l'interface Supabase.

## Tables

### `public.profiles`
Une ligne par utilisateur authentifié, créée automatiquement à l'inscription.

| Colonne | Type | Contraintes |
|---------|------|-------------|
| `id` | `uuid` | clé primaire, référence `auth.users(id)`, suppression en cascade |
| `full_name` | `text` | 1 à 120 caractères, ou `null` |
| `role` | `app_role` (`admin`, `member`) | `member` par défaut |
| `created_at` | `timestamptz` | immuable |
| `updated_at` | `timestamptz` | mis à jour par trigger |

## Sécurité (RLS)
| Action | Membre | Administrateur | Visiteur anonyme |
|--------|--------|----------------|------------------|
| Lire | son propre profil | tous les profils | refusé |
| Modifier son nom | oui | oui | refusé |
| Modifier un rôle | refusé (trigger) | oui | refusé |
| Créer / supprimer | refusé (trigger d'inscription / cascade uniquement) | refusé | refusé |

- `public.is_admin()` : `SECURITY DEFINER` avec `search_path` vide, pour éviter la récursion RLS et le détournement d'objets.
- `public.guard_profile_update()` : empêche un utilisateur final de changer un rôle sans être administrateur et rend `id` et `created_at` immuables. Les rôles de confiance (propriétaire de la base, service role) peuvent nommer le premier administrateur.
- `public.handle_new_user()` : crée le profil ; le nom fourni à l'inscription est nettoyé et tronqué à 120 caractères pour ne jamais bloquer une création de compte.

## Migrations
| Fichier | Rôle |
|---------|------|
| `20261203201018_profiles_and_roles.sql` | Table `profiles`, rôle, RLS, triggers |
| `20261203201159_allow_trusted_role_bootstrap.sql` | Correctif : permettre de nommer le premier administrateur (défaut détecté par le test RLS) |

Appliquer les migrations : `npx supabase db push --remote` (projet lié avec `npx supabase link`).

## Nommer le premier administrateur
Dans l'éditeur SQL de Supabase (rôle propriétaire) :
```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'adresse@exemple.fr');
```

Les tables métier seront ajoutées après l'analyse du sujet national.
