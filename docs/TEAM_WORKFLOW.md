# Organisation de l'équipe

1. Une tâche = une branche courte (`feat/…`, `fix/…`, `test/…`, `docs/…`).
2. Avant de pousser : `npm run check` (lint, types, tests + couverture, build).
3. Pull request vers `main` ; fusion uniquement si la CI est verte.
4. Messages de commit au format Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `ci:`, `chore:`).
5. Un Quality Gate rouge est traité immédiatement (objectif : jamais plus de 30 minutes).
