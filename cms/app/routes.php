<?php
declare(strict_types=1);

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\PublishController;

/** @var App\Core\Router $router */

// Public
$router->get('/login', [AuthController::class, 'showLogin']);
$router->post('/login', [AuthController::class, 'login']);

// Protégé (authentification requise)
$router->group(['auth' => true], static function (App\Core\Router $r): void {
    $r->post('/logout', [AuthController::class, 'logout']);
    $r->get('/', [DashboardController::class, 'index']);

    $r->get('/projects', [ProjectController::class, 'index']);
    $r->get('/projects/new', [ProjectController::class, 'create']);
    $r->post('/projects', [ProjectController::class, 'store']);
    $r->get('/projects/{id}/edit', [ProjectController::class, 'edit']);
    $r->post('/projects/{id}', [ProjectController::class, 'update']);
    $r->post('/projects/{id}/delete', [ProjectController::class, 'destroy']);

    $r->post('/publish', [PublishController::class, 'publish']);
});
