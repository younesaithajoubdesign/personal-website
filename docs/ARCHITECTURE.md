# Architecture

## Vue d'ensemble

```mermaid
flowchart LR
    subgraph InfinityFree
      CMS[CMS PHP natif] --- DB[(MySQL)]
    end
    CMS -- "1. Publier : commit des JSON\n(API GitHub, requête sortante)" --> GH[(GitHub\nfrontend/public/content)]
    GH -- "2. push → build auto" --> NF[Netlify\nsite React statique]
    CMS -- "upload images" --> CL[(Cloudinary CDN)]
    V((Visiteur, recruteur,\nGoogle, LinkedIn)) --> NF
    NF -. "images optimisées" .-> CL
    V -- "formulaire de contact" --> NFF[Netlify Forms]
```

## Pourquoi le CMS publie du JSON au lieu d'exposer une API

**Contrainte découverte :** l'hébergement gratuit InfinityFree impose un « Browser Security System »
(script `aes.js` + cookie `__test`) qui ne peut pas être désactivé. Toute requête qui n'exécute pas
de JavaScript (appel `fetch` depuis un autre domaine comme Netlify, robot d'indexation, curl…) reçoit
une page HTML au lieu du JSON. Une API REST sur InfinityFree appelée par le front Netlify **ne fonctionnerait pas**.

**Ce qui reste autorisé :** les requêtes **sortantes** depuis InfinityFree, et un navigateur humain
qui utilise le CMS.

**Décision (14/12/2026) :** le CMS n'est utilisé que par l'administrateur, dans son navigateur. Quand il clique
sur « Publier », le PHP génère tous les fichiers JSON et les commit **en un seul commit** dans le dépôt GitHub
(API Git Data). Netlify reconstruit le site, qui sert ces JSON depuis son propre domaine.

**Conséquences positives**
- Site public 100 % statique : rapide, gratuit, toujours en ligne même si InfinityFree tombe.
- Bien indexé par Google et prévisualisé correctement sur LinkedIn (crucial pour un portfolio).
- Historique complet de chaque publication dans Git (retour arrière possible).
- Brouillons naturels : rien n'est visible tant que ce n'est pas publié.

**Compromis acceptés**
- Un délai d'environ 1 minute entre « Publier » et la mise en ligne (temps de build Netlify).
- Les fonctions où les **visiteurs écrivent** (contact, commentaires) ne passent pas par le CMS :
  contact → Netlify Forms ; commentaires de la galerie → service externe (ex. Giscus) dans une phase ultérieure.

## Front-end (`frontend/`)

| Choix | Raison |
| --- | --- |
| React Router en mode « data » (`createBrowserRouter`, `loader`) | Les données sont chargées avant l'affichage de la page, pas d'écran vide puis de saut de mise en page |
| Pages chargées à la demande (`lazy`) | Chaque page est un fichier JS séparé → premier chargement léger |
| Tailwind 4 avec `@theme` | Les couleurs du design system sont des tokens ; la palette par défaut est désactivée pour imposer la cohérence |
| Blocs de contenu (`components/blocks/registry.js`) | Un projet = une liste de blocs typés ; ajouter un modèle UX = un composant + une définition côté CMS |
| `lib/content.js` comme unique point d'accès aux données | Changer de source de données ne touche qu'un fichier |
| Filtres dans l'URL (`?category=`) | Une vue filtrée peut être partagée et le bouton Retour fonctionne |

## CMS (`cms/`)

PHP 8 sans framework ni Composer (déploiement par simple FTP) :

- `app/Core` : routeur, requêtes/réponses, connexion PDO (requêtes préparées), authentification
  (mots de passe hachés, limitation des tentatives, régénération de session), jetons CSRF, vues.
- `app/Repositories` : tout le SQL est ici, jamais dans les contrôleurs ni les vues.
- `app/Publishing` : `ContentExporter` (base → JSON), `Publisher` (interface) avec `LocalPublisher` (dev)
  et `GithubPublisher` (production).
- `app/Blocks/definitions.php` : la liste des types de blocs, partagée avec le front.
- Sécurité InfinityFree : tout le dossier est dans `htdocs/`, les sous-dossiers privés sont protégés par `.htaccess`.
