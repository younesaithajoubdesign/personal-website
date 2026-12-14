<?php

declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__));

// Autoload PSR-4 minimal : App\Core\Router → app/Core/Router.php (pas besoin de Composer).
spl_autoload_register(static function (string $class): void {
    if (!str_starts_with($class, 'App\\')) {
        return;
    }
    $path = BASE_PATH . '/app/' . str_replace('\\', '/', substr($class, 4)) . '.php';
    if (is_file($path)) {
        require $path;
    }
});

require BASE_PATH . '/app/helpers.php';

App\Core\Env::load(BASE_PATH . '/.env');

date_default_timezone_set(env('APP_TIMEZONE', 'UTC'));

$isProd = env('APP_ENV') === 'production';
error_reporting(E_ALL);
ini_set('display_errors', $isProd ? '0' : '1');
ini_set('log_errors', '1');
ini_set('error_log', BASE_PATH . '/storage/logs/php-error.log');

// Session sécurisée (cookie HttpOnly, SameSite, Secure en HTTPS).
session_name('cms_session');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

set_exception_handler(static function (Throwable $e) use ($isProd): void {
    error_log((string) $e);
    http_response_code(500);
    echo $isProd ? 'Une erreur est survenue.' : '<pre>' . e((string) $e) . '</pre>';
});
