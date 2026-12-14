<?php
declare(strict_types=1);

namespace App\Repositories;

use App\Core\Database;

final class ProjectRepository
{
    private const JSON_FIELDS = ['tools', 'cover', 'blocks'];

    public function all(): array
    {
        return array_map([$this, 'hydrate'], Database::query(
            'SELECT * FROM projects ORDER BY sort_order, created_at DESC'
        )->fetchAll());
    }

    public function published(): array
    {
        return array_map([$this, 'hydrate'], Database::query(
            "SELECT * FROM projects WHERE status = 'published' ORDER BY sort_order, published_at DESC"
        )->fetchAll());
    }

    public function find(int $id): ?array
    {
        $row = Database::query('SELECT * FROM projects WHERE id = ?', [$id])->fetch();
        return $row ? $this->hydrate($row) : null;
    }

    public function slugExists(string $slug, ?int $exceptId = null): bool
    {
        return (bool) Database::query(
            'SELECT 1 FROM projects WHERE slug = ? AND id <> ?',
            [$slug, $exceptId ?? 0],
        )->fetchColumn();
    }

    public function save(array $data, ?int $id = null): int
    {
        foreach (self::JSON_FIELDS as $field) {
            $data[$field] = json_encode($data[$field] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        }
        $columns = ['slug', 'title', 'summary', 'category_slug', 'role', 'year', 'context', 'tools', 'cover', 'blocks', 'featured', 'status', 'sort_order'];
        $values = array_map(static fn ($c) => $data[$c] ?? null, $columns);

        if ($id === null) {
            $sql = 'INSERT INTO projects (' . implode(', ', $columns) . ', published_at) VALUES ('
                . implode(', ', array_fill(0, count($columns), '?')) . ", IF(? = 'published', NOW(), NULL))";
            Database::query($sql, [...$values, $data['status']]);
            return (int) Database::connection()->lastInsertId();
        }

        $set = implode(', ', array_map(static fn ($c) => "$c = ?", $columns));
        Database::query(
            "UPDATE projects SET $set, published_at = IF(status = 'published', COALESCE(published_at, NOW()), NULL) WHERE id = ?",
            [...$values, $id],
        );
        return $id;
    }

    public function delete(int $id): void
    {
        Database::query('DELETE FROM projects WHERE id = ?', [$id]);
    }

    private function hydrate(array $row): array
    {
        foreach (self::JSON_FIELDS as $field) {
            $row[$field] = json_field($row[$field] ?? null, $field === 'cover' ? null : []);
        }
        $row['featured'] = (bool) $row['featured'];
        return $row;
    }
}
