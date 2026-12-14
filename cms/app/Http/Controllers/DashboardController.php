<?php
declare(strict_types=1);

namespace App\Http\Controllers;

use App\Core\Request;
use App\Core\Response;
use App\Repositories\ContentRepository;

final class DashboardController
{
    public function index(Request $request): Response
    {
        $repo = new ContentRepository();
        return view('dashboard', [
            'title' => 'Tableau de bord',
            'counts' => $repo->counts(),
            'lastPublication' => $repo->lastPublication(),
            'publisher' => env('PUBLISHER', 'local'),
        ]);
    }
}
