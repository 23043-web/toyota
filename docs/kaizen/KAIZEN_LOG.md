# Journal Kaizen (PDCA)

Une entrée par amélioration livrée. Seules les mesures réellement relevées figurent ici.

---

## K-01 — Squelette de chargement de `/login` non testé (PR #13)

- **Plan — problème :** le rapport lcov signale 2 fonctions et 2 lignes jamais exécutées, toutes dans `LoginFormSkeleton` (`src/app/login/page.tsx`), le fallback `Suspense` vu par l'utilisateur pendant le chargement du formulaire.
- **Cause racine (5 pourquoi) :**
  1. Pourquoi non couvert ? Le test ne rend que l'état chargé.
  2. Pourquoi ? Le formulaire est simulé par un composant synchrone.
  3. Pourquoi ? Simuler une suspension n'était pas un réflexe dans l'équipe.
  4. Pourquoi est-ce gênant ? Un squelette exposé aux lecteurs d'écran ou focalisable passerait inaperçu.
  5. Pourquoi pas vu en revue ? Aucun seuil de couverture ne signale la baisse (voir K-06).
- **Do :** test qui suspend le formulaire (`use()` sur une promesse jamais résolue) et vérifie que le squelette est `aria-hidden`, sans élément focalisable, et que le titre reste accessible.
- **Fichiers :** `src/app/login/page.test.tsx`.
- **Check :** lint, typecheck, `test:coverage` et build verts. Test de mutation : retirer `aria-hidden` fait échouer le test.
- **Mesure :** tests 152 → 153 ; instructions 99,04 → 100 % ; fonctions 96,49 → 100 % ; lignes 98,94 → 100 % ; branches 100 → 100 %.
- **Act — standard :** tout composant avec `Suspense` est testé dans ses deux états (chargé / en attente).
- **Reste à faire :** K-06 (empêcher le retour sous ce niveau).

## K-02 — Documentation CI périmée (PR #14)

- **Problème :** `docs/CI_CD.md` annonçait `DEPLOYMENT.md` « à venir » alors qu'il existe depuis la PR #3.
- **Cause racine :** la doc qui annonce un futur fichier n'est pas relue quand ce fichier arrive.
- **Do :** remplacement par un lien relatif. **Fichiers :** `docs/CI_CD.md`.
- **Check :** lien vérifié (fichier présent). Aucun code touché.
- **Act — standard :** ne pas écrire « à venir » dans la doc ; ouvrir une entrée de backlog à la place.

## K-07 — Pourquoi la partie Kaizen du classement ne progresse pas (diagnostic, aucun code modifié)

- **Problème :** l'équipe lit « Kaizen = 0 ». Classement officiel du 04/12 01:28 UTC : pente **0/20**, résilience **0/10**, heijunka **9,46/10**, bonus **+5** ; qualité 60/60 ; 36 commits ; éligible.
- **Sources :** `scoring/scoring.py` du dépôt `Haingue/nuitdelinfo2026`, données publiées sur `haingue.github.io/nuitdelinfo2026/data/`, issue Haingue/nuitdelinfo2026#82.
- **Pente = 0 — cause racine :** pente = (qualité actuelle − qualité du premier relevé) / 30 × 20. Notre premier relevé (03/12 19:23 UTC) valait déjà 60/60 : aucun écart possible. C'est le cas décrit dans l'issue #82, que l'organisateur a reconnue (« je pourrai réanalyser entièrement vos repository »). **Aucune action de code ne peut faire monter ce poste.**
- **Résilience = 0 — cause racine :** elle compte les runs du workflow Toyota passés de rouge à vert. Aucun run n'a jamais échoué, d'où 0 redressement mais +5 de bonus « jamais rouge ». Casser la CI exprès pour « se redresser » est interdit et ferait perdre ce bonus : **on ne le fait pas.**
- **Heijunka 9,46 — seul levier légitime :** entropie de la répartition horaire des commits de `main`, en UTC, selon la **date d'auteur**. Le dépôt fusionne en « rebase », qui conserve cette date : l'heure de fusion ne change rien, seule compte l'heure d'écriture du commit. Répartition mesurée : 17h=5, 19h=9, 20h=5, 22h=1, 23h=5, 00h=6, 01h=6 → 9,47 recalculé (conforme au 9,46 officiel).
- **Simulation (même formule) :** une fois fusionnés les 9 commits en attente écrits à 00h et les 6 de nos PR #13–15 écrits à 01h, le score tombe à 9,00. Une heure qui ne contient qu'**un** commit fait plus baisser le score qu'elle ne l'aide (02h avec 1 commit : 9,23 → 8,96). Avec 6 à 7 commits réels par heure jusqu'à la fin de la nuit, il remonte à 9,43–9,47.
- **Act — standard :** écrire du travail réel régulièrement, environ 6 commits par heure répartis sur l'équipe ; ne pas accumuler une heure entière de commits ; ne jamais réécrire de date. Calendrier de fusion inutile pour ce poste, puisque la date d'auteur est conservée.
