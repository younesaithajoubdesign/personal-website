<?php
declare(strict_types=1);

namespace App\Publishing;

use App\Repositories\ContentRepository;
use Throwable;

final class PublishService
{
    public function run(?int $userId): PublishResult
    {
        $driver = env('PUBLISHER', 'local');
        $repo = new ContentRepository();

        try {
            $publisher = $driver === 'github' ? GithubPublisher::fromEnv() : LocalPublisher::fromEnv();
            $files = array_map([ContentExporter::class, 'encode'], (new ContentExporter())->export());
            $result = $publisher->publish($files, 'content: publish from CMS (' . date('Y-m-d H:i') . ')');
            $repo->logPublication($userId, $driver, $result->status, $result->filesCount, $result->reference, $result->message);
            return $result;
        } catch (Throwable $e) {
            $repo->logPublication($userId, $driver, 'failed', 0, null, $e->getMessage());
            throw $e;
        }
    }
}
