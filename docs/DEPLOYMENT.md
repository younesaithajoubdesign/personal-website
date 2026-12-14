# Déploiement

## 1. GitHub

1. Crée un dépôt (privé ou public) et pousse le projet depuis la racine `personal-website/`.
2. Crée un **fine-grained personal access token** : accès au **seul** dépôt du site, permission
   *Contents : Read and write*, expiration 1 an. Il servira au CMS pour publier.

## 2. Netlify (site public)

1. *Add new site → Import from GitHub* → choisis le dépôt.
2. **Base directory : `frontend`** (le reste est lu dans `frontend/netlify.toml`).
3. Variables d'environnement : `VITE_CLOUDINARY_CLOUD_NAME`.
4. Formulaires : rien à faire, Netlify détecte le formulaire `contact` au premier build
   (active les notifications e-mail dans *Forms → Form notifications*).

## 3. InfinityFree (CMS)

1. Crée un compte d'hébergement (un sous-domaine du type `cms-xxx.infinityfreeapp.com` suffit).
2. *MySQL Databases* : crée une base, puis dans **phpMyAdmin** importe `cms/database/schema.sql` puis `seed.sql`.
3. Compte admin : en local, `php tools/create-admin.php ton@email.com "Younes" --sql`, puis colle la requête
   affichée dans phpMyAdmin.
4. Crée `cms/.env` de production (à partir de `.env.example`) avec `APP_ENV=production`, les accès MySQL
   d'InfinityFree, `PUBLISHER=github` et le token GitHub. Envoie-le **une seule fois** par FTP dans `htdocs/`.
5. Active le SSL gratuit dans le panneau InfinityFree (le cookie de session passe alors en `Secure`).

## 4. Déploiement automatique du CMS (FTP)

Dans GitHub → *Settings → Secrets and variables → Actions*, crée `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`
(visibles dans *FTP Details* du panneau InfinityFree). Chaque push sur `main` qui modifie `cms/` envoie
les fichiers modifiés (`.github/workflows/deploy-cms.yml`). Tu peux aussi le lancer à la main (*Run workflow*).
FileZilla reste utile pour un dépannage ou pour envoyer le `.env`.

## 5. Cloudinary

Crée un dossier `portfolio/` (sous-dossiers `projects/`, `gallery/`, `articles/`). Pour l'instant, colle le
*public ID* des images dans le CMS ; l'upload direct depuis le CMS arrive avec la médiathèque (phase 2).

## Flux quotidien

1. Rédiger dans le CMS → statut *Publié* → **Publier le site**.
2. Le CMS commit `frontend/public/content/*.json` → Netlify reconstruit → en ligne en ~1 min.
3. Avant de modifier le code, fais un `git pull` pour récupérer les commits de contenu du CMS.
