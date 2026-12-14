<?php
declare(strict_types=1);

namespace App\Http\Controllers;

use App\Core\Auth;
use App\Core\Request;
use App\Core\Response;
use App\Publishing\PublishService;
use Throwable;

final class PublishController
{
    public function publish(Request $request): Response
    {
        try {
            $result = (new PublishService())->run(Auth::user()['id'] ?? null);
            flash($result->status === 'unchanged'
                ? 'Rien de nouveau à publier.'
                : "Publication réussie ({$result->message}). Le site sera à jour dans une minute environ.");
        } catch (Throwable $e) {
            error_log((string) $e);
            flash('Échec de la publication : ' . $e->getMessage(), 'error');
        }
        return Response::redirect('/');
    }
}
