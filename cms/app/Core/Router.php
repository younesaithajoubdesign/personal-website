<?php
declare(strict_types=1);

namespace App\Core;

/** Routeur minimal : méthodes GET/POST, paramètres {id}, groupes protégés par authentification. */
final class Router
{
    private array $routes = [];
    private array $groupOptions = [];

    public function get(string $path, array $handler): void
    {
        $this->add('GET', $path, $handler);
    }

    public function post(string $path, array $handler): void
    {
        $this->add('POST', $path, $handler);
    }

    public function group(array $options, callable $callback): void
    {
        $previous = $this->groupOptions;
        $this->groupOptions = array_merge($previous, $options);
        $callback($this);
        $this->groupOptions = $previous;
    }

    private function add(string $method, string $path, array $handler): void
    {
        $pattern = '#^' . preg_replace('#\{(\w+)\}#', '(?P<$1>[^/]+)', rtrim($path, '/') ?: '/') . '$#';
        $this->routes[] = compact('method', 'pattern', 'handler') + ['options' => $this->groupOptions];
    }

    public function dispatch(Request $request): Response
    {
        foreach ($this->routes as $route) {
            if ($route['method'] !== $request->method || !preg_match($route['pattern'], $request->path, $m)) {
                continue;
            }

            if (($route['options']['auth'] ?? false) && !Auth::check()) {
                return Response::redirect('/login');
            }
            if ($request->method === 'POST' && !Csrf::verify($request->input('_csrf'))) {
                return Response::html('Session expirée. Recharge la page et réessaie.', 419);
            }

            $request->params = array_filter($m, 'is_string', ARRAY_FILTER_USE_KEY);
            [$class, $method] = $route['handler'];
            return (new $class())->$method($request);
        }

        return Response::html(View::render('partials/404'), 404);
    }
}
