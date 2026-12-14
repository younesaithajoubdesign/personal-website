<?php
declare(strict_types=1);

namespace App\Publishing;

final class PublishResult
{
    public function __construct(
        public readonly string $status, // success | unchanged
        public readonly int $filesCount,
        public readonly ?string $reference = null,
        public readonly string $message = '',
    ) {
    }
}
