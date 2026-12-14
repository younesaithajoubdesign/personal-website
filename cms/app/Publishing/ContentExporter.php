<?php
declare(strict_types=1);

namespace App\Publishing;

use App\Repositories\ContentRepository;
use App\Repositories\ProjectRepository;

/**
 * Transforme le contenu publié de la base en fichiers JSON lus par le front.
 * Le format de sortie est le « contrat » entre le CMS et le front (voir docs/CONTENT-CONTRACT.md).
 *
 * @return array<string, array> chemin relatif (ex. "projects/coral.json") → données
 */
final class ContentExporter
{
    public function __construct(
        private readonly ContentRepository $content = new ContentRepository(),
        private readonly ProjectRepository $projects = new ProjectRepository(),
    ) {
    }

    public function export(): array
    {
        $files = [];
        $site = $this->content->setting('site');

        $files['site.json'] = [
            'generatedAt' => gmdate('c'),
            'owner' => $site['owner'] ?? [],
            'socials' => $site['socials'] ?? [],
            'home' => $this->content->setting('home'),
            'designTokens' => $this->content->setting('design_tokens'),
        ];
        $files['about.json'] = $this->content->setting('about');

        // Projets
        $projects = $this->projects->published();
        $files['projects.json'] = [
            'categories' => $this->content->categories('project'),
            'items' => array_map(static fn (array $p) => [
                'slug' => $p['slug'],
                'title' => $p['title'],
                'summary' => $p['summary'],
                'category' => $p['category_slug'],
                'featured' => $p['featured'],
                'cover' => $p['cover'],
            ], $projects),
        ];
        foreach ($projects as $p) {
            $files["projects/{$p['slug']}.json"] = [
                'slug' => $p['slug'],
                'title' => $p['title'],
                'summary' => $p['summary'],
                'role' => $p['role'],
                'year' => $p['year'],
                'context' => $p['context'],
                'tools' => $p['tools'],
                'cover' => $p['cover'],
                'blocks' => $p['blocks'],
            ];
        }

        // Galerie
        $categories = $this->content->categories('gallery');
        $labels = array_column($categories, 'label', 'slug');
        $files['gallery.json'] = [
            'categories' => $categories,
            'items' => array_map(static fn (array $w) => [
                'id' => $w['slug'],
                'title' => $w['title'],
                'description' => $w['description'],
                'type' => $w['category_slug'],
                'typeLabel' => $labels[$w['category_slug']] ?? '',
                'ratio' => $w['ratio'],
                'image' => json_field($w['image'], null),
                'skills' => json_field($w['skills']),
                'tools' => json_field($w['tools']),
                'related' => json_field($w['related']),
            ], $this->content->publishedGallery()),
        ];

        // Articles
        $articles = $this->content->publishedArticles();
        $files['articles.json'] = [
            'items' => array_map(static fn (array $a) => [
                'slug' => $a['slug'],
                'title' => $a['title'],
                'excerpt' => $a['excerpt'],
                'publishedAt' => substr((string) $a['published_at'], 0, 10),
                'tags' => json_field($a['tags']),
            ], $articles),
        ];
        foreach ($articles as $a) {
            $files["articles/{$a['slug']}.json"] = [
                'slug' => $a['slug'],
                'title' => $a['title'],
                'excerpt' => $a['excerpt'],
                'publishedAt' => substr((string) $a['published_at'], 0, 10),
                'cover' => json_field($a['cover'], null),
                'blocks' => json_field($a['blocks']),
            ];
        }

        return $files;
    }

    public static function encode(array $data): string
    {
        return json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    }
}
