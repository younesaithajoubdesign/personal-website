<?php

declare(strict_types=1);

/*
 * Front controller du CMS.
 * Local : `php -S localhost:8000 index.php` depuis le dossier cms/.
 */

// Serveur PHP intégré : laisser passer les fichiers statiques (assets/…).
if (PHP_SAPI === 'cli-server') {
    $file = __DIR__ . parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    if (is_file($file) && str_starts_with(realpath($file), __DIR__ . '/assets')) {
        return false;
    }
}

require __DIR__ . '/app/bootstrap.php';

$router = new App\Core\Router();
require __DIR__ . '/app/routes.php';

$router->dispatch(App\Core\Request::capture())->send();
