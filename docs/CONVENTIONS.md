# Conventions

## Git

- `main` = ce qui est en ligne. On ne développe jamais directement dessus.
- Une branche par fonctionnalité : `feat/gallery-lightbox`, `fix/header-mobile`, `docs/deployment`.
- Fusion vers `main` par **Pull Request** (même seul : la PR documente le travail et lance la CI).
- Messages de commit au format [Conventional Commits](https://www.conventionalcommits.org/fr/) :
  `feat(front): add project filters`, `fix(cms): keep blocks on validation error`, `docs: explain publishing`.
  Les commits de publication du CMS commencent par `content:`.

## Code

- Front : composants en `PascalCase.jsx`, utilitaires en `camelCase.js`, une page par fichier dans `pages/`.
- Toujours passer par `ROUTES` (`config/routes.js`) pour les liens.
- Couleurs uniquement via les tokens (`bg-blue`, `text-black/60`…), jamais de valeur hexadécimale dans un composant.
- CMS : `declare(strict_types=1)`, SQL uniquement dans `Repositories`, toute sortie HTML passe par `e()`.

## Accessibilité (à vérifier à chaque page)

- Un seul `h1`, titres hiérarchisés sans saut de niveau.
- Navigation complète au clavier, focus visible.
- Texte alternatif sur chaque image porteuse de sens (`alt=""` pour les images décoratives).
- Contraste AA minimum (attention : texte blanc sur `yellow`, `green` ou `pink` est insuffisant → texte `black`).
- Respect de `prefers-reduced-motion`.
- Contrôle : Lighthouse + navigation au clavier + lecteur d'écran (VoiceOver) avant chaque mise en ligne importante.
