# Exigences du sujet national

> **Sujet 2026** (20ᵉ édition, du 3 décembre 16 h 39 au 4 décembre 8 h 01) : créer « votre musée des réussites de l'Humanité », de 2006 à 2046.
> Source : [sujet officiel (PDF)](https://www.nuitdelinfo.com/materiel_communication/2026/sujets/LaNuitDeLInfo2026-Sujet-1-Musee-2026.pdf).

Notre réponse : le **Musée des Réussites de l'Humanité · 2006—2046**, en ligne sur https://toyota-self.vercel.app.

Le visiteur revient d'un voyage en 2046. Il traverse une Grande Galerie en trois ailes, de 2006 à 2046, avant que ses souvenirs du futur ne s'effacent. Les réussites postérieures à 2026 sont imaginées.

## Correspondance exigence → fonctionnalité → preuve

| ID | Exigence (citation du sujet) | Type | Réponse dans l'application | Preuve (code et tests) |
|----|------------------------------|------|----------------------------|------------------------|
| N-01 | « créer votre musée des réussites de l'Humanité » | obligatoire | Musée complet : prologue (le voyage vers 2046), Grande Galerie 3D, épilogue | `src/components/museum/MuseumExperience.tsx`, `museum-app.tsx` · `MuseumExperience.test.tsx`, `museum-app.test.tsx` |
| N-02 | « Que s'est-il passé entre 2006 et 2046 ? » | obligatoire | Frise de 16 jalons, de 2006 à 2046. Trois ailes : Souvenirs (2006–2025), Rotonde du Présent (2026), Horizons (2026–2046) | `src/data/museum.ts` (`MILESTONES`, `WINGS`), `TimelineSection.tsx` · `src/data/museum.test.ts` |
| N-03 | « Visites guidées » | souhaité | Visite guidée automatique en 6 étapes : pause à la molette ou au toucher, étapes sautables, fermeture par Échap | `GuidedTour.tsx` · `GuidedTour.test.tsx`, e2e « la visite guidée se pilote et se ferme au clavier » |
| N-04 | « salles thématiques » | souhaité | 6 salles : Énergies Infinies, Vivant Régénéré, Horizons, Intelligences, Solidarités, Hasards Heureux | `ROOMS`, `RoomsSection.tsx` |
| N-05 | « collections insolites » | souhaité | 6 collections insolites, dont le Cabinet des Échecs Fertiles | `CURIOSITIES`, `CuriositiesSection.tsx` |
| N-06 | « expositions permanentes ou éphémères » | souhaité | Permanentes : les trois ailes de la Grande Galerie. Éphémère : **à faire** (backlog Kaizen) | `WINGS`, `src/three/museumScene.ts` |
| N-07 | Inventeurs, collectifs, « hasards heureux » | souhaité | Salle des Hasards Heureux : erreurs fécondes, bricolages de génie, concours Lépine | `ROOMS` (`Salle des Hasards Heureux`) |
| N-08 | « accessible au plus grand nombre » | obligatoire | Version éditoriale complète sans WebGL ; `prefers-reduced-motion` respecté et mémorisé ; lien d'évitement et navigation clavier ; contrôle WCAG automatisé ; affichage mobile | e2e : « le site classique reste complet lorsque WebGL est indisponible », « le lien d'évitement est le premier arrêt clavier », « la page d'accueil ne présente aucune violation WCAG automatisée » ; règles ESLint `jsx-a11y` |
| N-09 | « transmettre, inspirer » | souhaité | Épilogue : « L'avenir ne se visite pas. Il se construit. » | `Epilogue.tsx`, `EPILOGUE_TITLE` |
| N-10 | Règles du jeu : un site en ligne que le jury peut visiter | obligatoire | Déploiement continu de `main` sur Vercel | https://toyota-self.vercel.app · [DEPLOYMENT.md](DEPLOYMENT.md) |

La correspondance détaillée exigence → fonctionnalité → tests est tenue dans [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md).
