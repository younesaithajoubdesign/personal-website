<?php
declare(strict_types=1);

namespace App\Http\Controllers;

use App\Core\Auth;
use App\Core\Request;
use App\Core\Response;
use App\Core\View;

final class AuthController
{
    public function showLogin(Request $request): Response
    {
        if (Auth::check()) {
            return Response::redirect('/');
        }
        return Response::html(View::render('auth/login', ['error' => null, 'email' => ''], 'layout-guest'));
    }

    public function login(Request $request): Response
    {
        $email = (string) $request->input('email', '');
        $password = (string) ($request->body['password'] ?? '');
        $error = null;

        if (Auth::tooManyAttempts($request->ip())) {
            $error = 'Trop de tentatives. Réessaie dans 15 minutes.';
        } elseif (!Auth::attempt($email, $password, $request->ip())) {
            $error = 'Email ou mot de passe incorrect.';
        }

        if ($error) {
            return Response::html(View::render('auth/login', compact('error', 'email'), 'layout-guest'), 422);
        }
        return Response::redirect('/');
    }

    public function logout(Request $request): Response
    {
        Auth::logout();
        return Response::redirect('/login');
    }
}
