<?php
declare(strict_types=1);

namespace App\Publishing;

use RuntimeException;

/** Développement : écrit les JSON directement dans frontend/public/content. */
final class LocalPublisher implements Publisher
{
    public function __construct(private readonly string $directory)
    {
    }

    public static function fromEnv(): self
    {
        $dir = env('PUBLISH_LOCAL_DIR', '../frontend/public/content');
        return new self(str_starts_with($dir, '/') ? $dir : BASE_PATH . '/' . $dir);
    }

    public function publish(array $files, string $message): PublishResult
    {
        if (!is_dir($this->directory) && !mkdir($this->directory, 0775, true)) {
            throw new RuntimeException("Dossier de publication inaccessible : {$this->directory}");
        }

        // Supprime les anciens JSON qui ne sont plus publiés (ex. projet repassé en brouillon).
        $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($this->directory, \FilesystemIterator::SKIP_DOTS));
        foreach ($iterator as $file) {
            $relative = ltrim(substr($file->getPathname(), strlen($this->directory)), '/');
            if ($file->getExtension() === 'json' && !isset($files[$relative])) {
                unlink($file->getPathname());
            }
        }

        $changed = 0;
        foreach ($files as $path => $content) {
            $target = $this->directory . '/' . $path;
            if (is_file($target) && file_get_contents($target) === $content) {
                continue;
            }
            if (!is_dir(dirname($target))) {
                mkdir(dirname($target), 0775, true);
            }
            file_put_contents($target, $content, LOCK_EX);
            $changed++;
        }

        return new PublishResult($changed ? 'success' : 'unchanged', count($files), null, "$changed fichier(s) écrit(s)");
    }
}
