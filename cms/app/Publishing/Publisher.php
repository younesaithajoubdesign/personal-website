<?php
declare(strict_types=1);

namespace App\Publishing;

interface Publisher
{
    /**
     * Publie l'ensemble des fichiers (les fichiers absents de la liste sont supprimés).
     * @param array<string, string> $files chemin relatif → contenu JSON
     */
    public function publish(array $files, string $message): PublishResult;

    public static function fromEnv(): self;
}
