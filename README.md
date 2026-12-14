# Site personnel — Younes Ait Hajoub

Portfolio de designer en interaction humain-machine : projets (études de cas UX), galerie de travaux,
blog, et un CMS sur mesure pour tout gérer.

## Architecture en une phrase

Le **CMS** (PHP natif + MySQL, sur InfinityFree) publie le contenu sous forme de **fichiers JSON** commités
dans ce dépôt ; **Netlify** reconstruit alors le **site public** (React + Vite + Tailwind), qui ne fait que lire ces JSON.
Les images sont servies par **Cloudinary**. → Détails et raisons : [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

```
personal-website/
├── frontend/          Site public — React 19, Vite, Tailwind CSS 4, React Router
│   ├── public/content/   JSON publiés par le CMS (ne pas modifier à la main en production)
│   └── src/
│       ├── app/            router (routes + chargement des pages à la demande)
│       ├── config/         chemins des routes, navigation
│       ├── layouts/        RootLayout (header, footer, skip link)
│       ├── pages/          une page = un fichier (composant + loader de données)
│       ├── components/
│       │   ├── layout/       Header, Footer, Logo
│       │   ├── ui/           Button, Tag, Media, PageHeader… (design system)
│       │   ├── content/      ProjectCard, ArticleRow…
│       │   └── blocks/       blocs de contenu (texte, persona, carte d'empathie, mind map…)
│       └── lib/            accès au contenu, Cloudinary, utilitaires
├── cms/               CMS — PHP 8 natif, MySQL (déployé dans htdocs/ d'InfinityFree)
│   ├── app/              Core (routeur, auth, CSRF, BDD), contrôleurs, dépôts, publication, blocs
│   ├── views/            templates de l'interface d'administration
│   ├── database/         schema.sql, seed.sql
│   └── tools/            create-admin.php
├── docs/              Architecture, contrat de contenu, conventions, déploiement, roadmap
└── .github/workflows/ CI (lint + build) et déploiement FTP du CMS
```

## Démarrer en local

Prérequis : Node 22+, PHP 8.2+, MySQL/MariaDB (ex. via MAMP ou Homebrew).

```bash
# 1. Front
cd frontend
npm install
npm run dev                         # http://localhost:5173

# 2. CMS (dans un autre terminal)
cd cms
cp .env.example .env                # puis renseigne DB_*
mysql -u root -e "CREATE DATABASE portfolio CHARACTER SET utf8mb4"
mysql -u root portfolio < database/schema.sql
mysql -u root portfolio < database/seed.sql
php tools/create-admin.php youneshajoub1234@email.com "Younes"
php -S localhost:8000 index.php     # http://localhost:8000
```

En local, `PUBLISHER=local` : le bouton **Publier le site** écrit directement dans `frontend/public/content/`,
et le front en mode dev affiche le résultat après un rechargement.

## Documentation

| Fichier | Contenu |
| --- | --- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Schéma, choix techniques et leurs raisons |
| [CONTENT-CONTRACT.md](docs/CONTENT-CONTRACT.md) | Format des JSON échangés entre CMS et front |
| [CONVENTIONS.md](docs/CONVENTIONS.md) | Git, commits, nommage, accessibilité |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Netlify, InfinityFree, FTP, GitHub, Cloudinary |
| [ROADMAP.md](docs/ROADMAP.md) | Étapes de développement |
