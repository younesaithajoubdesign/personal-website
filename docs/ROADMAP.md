# Roadmap

Chaque phase se termine par une mise en ligne. Les projets du portfolio peuvent documenter ce processus lui-même.

## Phase 0 — Fondations ✅ (14/12/2026)
- Monorepo `frontend/` + `cms/`, docs, CI, déploiement FTP automatique.
- Front : thème Tailwind (tokens), routes, layout, pages, chargement des données, blocs UX.
- CMS : authentification sécurisée, CRUD projets, publication JSON (local et GitHub).

## Phase 1 — Design dans Figma (avant de coder chaque page)
- Recherche : objectifs du site (recruteurs, écoles doctorales, clients), personas, parcours.
- Design system Figma aligné sur les tokens du code (couleurs, typographie, espacements, composants).
- Maquettes desktop + mobile de toutes les pages, y compris les états (chargement, vide, erreur, 404).

## Phase 2 — CMS : tout le contenu
- Galerie (CRUD + travaux liés), articles, pages Accueil / About (éditeurs de réglages).
- Médiathèque : upload signé vers Cloudinary depuis le CMS, choix d'image dans un sélecteur.
- Catégories, réseaux sociaux, informations du propriétaire.

## Phase 3 — Éditeurs
- Éditeur visuel de blocs (ajout, réordonnancement par glisser-déposer, formulaires générés depuis `definitions.php`).
- Éditeur d'articles (mêmes blocs + code, tableau, intégration vidéo).
- Prévisualisation avant publication.

## Phase 4 — Design system piloté par le CMS
- Édition des tokens dans le CMS → publiés dans `site.json` → injectés en variables CSS.

## Phase 5 — Qualité et visibilité
- Pré-rendu des pages (SEO, aperçus LinkedIn avec Open Graph par projet), sitemap.xml, robots.txt.
- Lightbox de la galerie, commentaires (Giscus), bilinguisme EN/FR.
- Audit accessibilité (WCAG 2.2 AA) et performance (Lighthouse ≥ 95), tests.
