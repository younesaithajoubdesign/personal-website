# Front-end — site public

React 19 · Vite · Tailwind CSS 4 · React Router (mode data).

```bash
npm install
npm run dev      # développement
npm run lint     # oxlint
npm run build    # build de production dans dist/
```

- Thème et tokens : `src/index.css` (`@theme`).
- Routes : `src/app/router.jsx` et chemins dans `src/config/routes.js`.
- Contenu : JSON dans `public/content/` (publiés par le CMS) — format décrit dans `../docs/CONTENT-CONTRACT.md`.
- Variables d'environnement : voir `.env.example`.
