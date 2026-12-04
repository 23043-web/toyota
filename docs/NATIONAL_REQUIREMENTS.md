# Exigences du produit

## Thème implémenté

**Musée des Réussites de l’Humanité, 2006—2046.** Le produit propose une visite en français qui relie des réussites documentées à des futurs que les visiteurs peuvent interroger plutôt que subir.

## Règles éditoriales

| ID | Exigence | Critère vérifiable |
|----|----------|--------------------|
| N-01 | Présenter les réussites dans leur contexte | Chaque archive comporte un récit et un héritage, pas seulement une date. |
| N-02 | Distinguer les faits des projections | Toute entrée post-2026 porte la nature `projection` et le libellé « Fiction spéculative ». |
| N-03 | Rendre les faits vérifiables | Toute entrée `documente` possède une source primaire ; les images exposent crédit et licence. |
| N-04 | Rendre la visite inclusive | Clavier, mouvement réduit, mobile, absence de WebGL et contraste sont testés. |
| N-05 | Faire du visiteur un acteur | Un manifeste personnel et partageable relie un principe à un geste concret. |
| N-06 | Protéger les données | Aucun compte n’est requis pour le musée ; le manifeste n’a pas de stockage serveur. |

Les invariants N-02 et N-03 sont également vérifiés par `validateArchives` afin qu’une entrée future ne puisse pas être présentée comme un fait documenté.

La correspondance détaillée exigence → implémentation → tests est tenue dans [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md).
