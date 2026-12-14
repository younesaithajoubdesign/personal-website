<?php
declare(strict_types=1);

namespace App\Repositories;

use App\Core\Database;

/** Accès en lecture aux autres contenus (réglages, catégories, galerie, articles). */
final class ContentRepository
{
    public function setting(string $key, mixed $default = []): mixed
    {
        $value = Database::query('SELECT value FROM settings WHERE `key` = ?', [$key])->fetchColumn();
        return $value === false ? $default : json_field($value, $default);
    }

    public function categories(string $scope): array
    {
        return Database::query(
            'SELECT slug, label FROM categories WHERE scope = ? ORDER BY sort_order, label',
            [$scope],
        )->fetchAll();
    }

    public function publishedGallery(): array
    {
        return Database::query(
            "SELECT * FROM gallery_items WHERE status = 'published' ORDER BY sort_order, created_at DESC"
        )->fetchAll();
    }

    public function publishedArticles(): array
    {
        return Database::query(
            "SELECT * FROM articles WHERE status = 'published' AND published_at <= NOW() ORDER BY published_at DESC"
        )->fetchAll();
    }

    public function counts(): array
    {
        $count = static fn (string $table) => (int) Database::query("SELECT COUNT(*) FROM $table")->fetchColumn();
        return [
            'projects' => $count('projects'),
            'gallery' => $count('gallery_items'),
            'articles' => $count('articles'),
            'media' => $count('media'),
        ];
    }

    public function lastPublication(): ?array
    {
        return Database::query('SELECT * FROM publications ORDER BY id DESC LIMIT 1')->fetch() ?: null;
    }

    public function logPublication(?int $userId, string $publisher, string $status, int $files, ?string $reference, string $message): void
    {
        Database::query(
            'INSERT INTO publications (user_id, publisher, status, files_count, reference, message) VALUES (?, ?, ?, ?, ?, ?)',
            [$userId, $publisher, $status, $files, $reference, $message],
        );
    }
}
