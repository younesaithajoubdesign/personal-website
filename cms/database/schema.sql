-- Schéma du CMS — MySQL 5.7+ / MariaDB 10.2+ (InfinityFree : importer via phpMyAdmin).
-- Les colonnes JSON sont stockées en LONGTEXT (compatible partout) et validées par le PHP.

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email         VARCHAR(190) NOT NULL UNIQUE,
  name          VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  last_login_at DATETIME NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS login_attempts (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ip           VARCHAR(45) NOT NULL,
  attempted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_ip_time (ip, attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Réglages clé → JSON : 'site' (identité, réseaux), 'home', 'about', 'design_tokens', 'navigation'…
CREATE TABLE IF NOT EXISTS settings (
  `key`      VARCHAR(80) PRIMARY KEY,
  value      LONGTEXT NOT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catégories partagées : scope = 'project' ou 'gallery'.
CREATE TABLE IF NOT EXISTS categories (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  scope      ENUM('project','gallery') NOT NULL,
  slug       VARCHAR(80) NOT NULL,
  label      VARCHAR(120) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE KEY uq_scope_slug (scope, slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Projets (études de cas) : le contenu est une liste de blocs JSON
-- ex. [{"id":"b1","type":"persona","data":{...}}]
CREATE TABLE IF NOT EXISTS projects (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(160) NOT NULL UNIQUE,
  title         VARCHAR(200) NOT NULL,
  summary       TEXT NULL,
  category_slug VARCHAR(80) NULL,
  role          VARCHAR(160) NULL,
  year          VARCHAR(20) NULL,
  context       VARCHAR(200) NULL,
  tools         LONGTEXT NULL,          -- ["Figma","React"]
  cover         LONGTEXT NULL,          -- {"publicId":"…","alt":"…","width":…,"height":…}
  blocks        LONGTEXT NULL,
  featured      TINYINT(1) NOT NULL DEFAULT 0,
  status        ENUM('draft','published') NOT NULL DEFAULT 'draft',
  sort_order    INT NOT NULL DEFAULT 0,
  published_at  DATETIME NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status_order (status, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Travaux de la galerie (graphisme, 3D…)
CREATE TABLE IF NOT EXISTS gallery_items (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(160) NOT NULL UNIQUE,
  title         VARCHAR(200) NOT NULL,
  description   TEXT NULL,
  category_slug VARCHAR(80) NULL,
  image         LONGTEXT NULL,
  ratio         VARCHAR(40) NULL,       -- classe d'aspect, ex. aspect-square
  skills        LONGTEXT NULL,
  tools         LONGTEXT NULL,
  related       LONGTEXT NULL,          -- slugs de travaux liés
  status        ENUM('draft','published') NOT NULL DEFAULT 'draft',
  sort_order    INT NOT NULL DEFAULT 0,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Articles du blog (même système de blocs que les projets)
CREATE TABLE IF NOT EXISTS articles (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug         VARCHAR(160) NOT NULL UNIQUE,
  title        VARCHAR(200) NOT NULL,
  excerpt      TEXT NULL,
  cover        LONGTEXT NULL,
  blocks       LONGTEXT NULL,
  tags         LONGTEXT NULL,
  status       ENUM('draft','published') NOT NULL DEFAULT 'draft',
  published_at DATETIME NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status_date (status, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Médiathèque : références vers Cloudinary (les fichiers ne sont pas stockés ici)
CREATE TABLE IF NOT EXISTS media (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  public_id  VARCHAR(255) NOT NULL UNIQUE,
  url        VARCHAR(500) NOT NULL,
  format     VARCHAR(20) NULL,
  width      INT UNSIGNED NULL,
  height     INT UNSIGNED NULL,
  alt        VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Historique des publications
CREATE TABLE IF NOT EXISTS publications (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT UNSIGNED NULL,
  publisher   VARCHAR(20) NOT NULL,
  status      ENUM('success','unchanged','failed') NOT NULL,
  files_count INT UNSIGNED NOT NULL DEFAULT 0,
  reference   VARCHAR(120) NULL,         -- SHA du commit GitHub
  message     TEXT NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
