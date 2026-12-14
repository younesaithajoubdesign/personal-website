<?php
declare(strict_types=1);

namespace App\Core;

/** Jeton anti-CSRF par session, vérifié sur chaque requête POST. */
final class Csrf
{
    public static function token(): string
    {
        return $_SESSION['_csrf'] ??= bin2hex(random_bytes(32));
    }

    public static function verify(mixed $token): bool
    {
        return is_string($token) && isset($_SESSION['_csrf']) && hash_equals($_SESSION['_csrf'], $token);
    }
}
