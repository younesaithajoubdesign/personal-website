<?php
declare(strict_types=1);

namespace App\Publishing;

use RuntimeException;

/**
 * Production : commit de tous les JSON en UN seul commit sur GitHub (API Git Data).
 * Netlify détecte le commit et reconstruit le site → contenu à jour en ~1 minute.
 * InfinityFree autorise les requêtes sortantes : ce flux contourne son blocage des requêtes entrantes.
 */
final class GithubPublisher implements Publisher
{
    private const API = 'https://api.github.com';

    public function __construct(
        private readonly string $token,
        private readonly string $repo,
        private readonly string $branch,
        private readonly string $contentPath,
    ) {
    }

    public static function fromEnv(): self
    {
        $token = env('GITHUB_TOKEN');
        $repo = env('GITHUB_REPO');
        if (!$token || !$repo || $repo === 'owner/repo') {
            throw new RuntimeException('GITHUB_TOKEN et GITHUB_REPO doivent être définis dans .env');
        }
        return new self($token, $repo, env('GITHUB_BRANCH', 'main'), trim(env('GITHUB_CONTENT_PATH', 'frontend/public/content'), '/'));
    }

    public function publish(array $files, string $message): PublishResult
    {
        $ref = $this->request('GET', "/repos/{$this->repo}/git/ref/heads/{$this->branch}");
        $parentSha = $ref['object']['sha'];
        $parent = $this->request('GET', "/repos/{$this->repo}/git/commits/{$parentSha}");
        $baseTree = $parent['tree']['sha'];

        $tree = [];
        foreach ($files as $path => $content) {
            $tree[] = ['path' => "{$this->contentPath}/{$path}", 'mode' => '100644', 'type' => 'blob', 'content' => $content];
        }

        // Fichiers de contenu existants qui ne sont plus publiés → suppression (sha = null).
        $existing = $this->request('GET', "/repos/{$this->repo}/git/trees/{$baseTree}?recursive=1");
        $wanted = array_flip(array_column($tree, 'path'));
        foreach ($existing['tree'] as $entry) {
            if ($entry['type'] === 'blob'
                && str_starts_with($entry['path'], $this->contentPath . '/')
                && str_ends_with($entry['path'], '.json')
                && !isset($wanted[$entry['path']])) {
                $tree[] = ['path' => $entry['path'], 'mode' => '100644', 'type' => 'blob', 'sha' => null];
            }
        }

        $newTree = $this->request('POST', "/repos/{$this->repo}/git/trees", ['base_tree' => $baseTree, 'tree' => $tree]);
        if ($newTree['sha'] === $baseTree) {
            return new PublishResult('unchanged', count($files), $parentSha, 'Aucun changement à publier');
        }

        $commit = $this->request('POST', "/repos/{$this->repo}/git/commits", [
            'message' => $message,
            'tree' => $newTree['sha'],
            'parents' => [$parentSha],
        ]);
        $this->request('PATCH', "/repos/{$this->repo}/git/refs/heads/{$this->branch}", ['sha' => $commit['sha']]);

        return new PublishResult('success', count($files), $commit['sha'], 'Commit ' . substr($commit['sha'], 0, 7));
    }

    private function request(string $method, string $path, ?array $body = null): array
    {
        $ch = curl_init(self::API . $path);
        curl_setopt_array($ch, [
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 20,
            CURLOPT_HTTPHEADER => [
                'Accept: application/vnd.github+json',
                'Authorization: Bearer ' . $this->token,
                'X-GitHub-Api-Version: 2022-11-28',
                'User-Agent: portfolio-cms',
                'Content-Type: application/json',
            ],
            CURLOPT_POSTFIELDS => $body === null ? null : json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        ]);
        $raw = curl_exec($ch);
        $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $error = curl_error($ch);
        curl_close($ch);

        if ($raw === false) {
            throw new RuntimeException("GitHub injoignable : $error");
        }
        $data = json_decode((string) $raw, true) ?? [];
        if ($status >= 400) {
            throw new RuntimeException("GitHub $status sur $method $path : " . ($data['message'] ?? 'erreur inconnue'));
        }
        return $data;
    }
}
