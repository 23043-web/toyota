# Système visuel « atelier »

Inspiré du vocabulaire de l'usine plutôt que d'un kit SaaS générique.

## Couleurs (tokens dans `src/app/globals.css`)
| Token | Valeur | Rôle |
|-------|--------|------|
| `--machine-700` | `#2f4a3c` | Couleur dominante : vert machine-outil (famille RAL 6011) |
| `--machine-100` | `#e2e9e3` | Fond, avec une grille de 48 px rappelant le marquage au sol |
| `--ink` | `#15201a` | Texte |
| `--andon-stop` | `#c8102e` | Arrêt / critique |
| `--andon-warn` | `#f2a900` | Alerte, focus clavier, ruban de signalisation |
| `--andon-run` | `#1f9d55` | Marche / résolu |

Les couleurs Andon portent toujours un sens d'état et sont toujours doublées d'un texte (jamais la couleur seule).

## Typographie
Une seule famille, **Archivo** variable : largeur condensée (`.type-signage`, `font-stretch: 62%`) pour les titres façon signalétique d'atelier, largeur normale pour le texte ; chiffres tabulaires partout.

## Mouvement
Un seul moment orchestré : l'allumage séquentiel rouge → ambre → vert de la colonne Andon au chargement (Jidoka : arrêter, corriger, repartir). Désactivé avec `prefers-reduced-motion`.

## Accessibilité
Contraste AA, focus visible (contour ambre 3 px), cibles ≥ 44 px, `lang="fr"`.
