<?php
declare(strict_types=1);

namespace App\Core;

final class Auth
{
    private const MAX_ATTEMPTS = 5;
    private const WINDOW_MINUTES = 15;

    public static function check(): bool
    {
        return isset($_SESSION['user_id']);
    }

    public static function user(): ?array
    {
        static $user = null;
        if ($user === null && self::check()) {
            $user = Database::query('SELECT id, email, name FROM users WHERE id = ?', [$_SESSION['user_id']])->fetch() ?: null;
        }
        return $user;
    }

    public static function tooManyAttempts(string $ip): bool
    {
        $count = Database::query(
            'SELECT COUNT(*) FROM login_attempts WHERE ip = ? AND attempted_at > (NOW() - INTERVAL ' . self::WINDOW_MINUTES . ' MINUTE)',
            [$ip],
        )->fetchColumn();
        return (int) $count >= self::MAX_ATTEMPTS;
    }

    public static function attempt(string $email, string $password, string $ip): bool
    {
        $user = Database::query('SELECT id, password_hash FROM users WHERE email = ?', [$email])->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            Database::query('INSERT INTO login_attempts (ip) VALUES (?)', [$ip]);
            return false;
        }

        session_regenerate_id(true); // évite la fixation de session
        $_SESSION['user_id'] = (int) $user['id'];
        Database::query('DELETE FROM login_attempts WHERE ip = ?', [$ip]);
        Database::query('UPDATE users SET last_login_at = NOW() WHERE id = ?', [$user['id']]);
        return true;
    }

    public static function logout(): void
    {
        $_SESSION = [];
        session_regenerate_id(true);
    }
}
