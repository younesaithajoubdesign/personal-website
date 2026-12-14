<?php
declare(strict_types=1);

namespace App\Core;

/** Rend un template PHP de views/ ; `layout` enveloppe le contenu dans views/layout.php. */
final class View
{
    public static function render(string $template, array $data = [], ?string $layout = 'layout'): string
    {
        $content = self::capture($template, $data);
        return $layout ? self::capture($layout, $data + ['content' => $content]) : $content;
    }

    private static function capture(string $template, array $data): string
    {
        extract($data, EXTR_SKIP);
        ob_start();
        require BASE_PATH . '/views/' . $template . '.php';
        return (string) ob_get_clean();
    }
}
