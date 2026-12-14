<?php
declare(strict_types=1);

namespace App\Http\Controllers;

use App\Core\Request;
use App\Core\Response;
use App\Repositories\ContentRepository;
use App\Repositories\ProjectRepository;

final class ProjectController
{
    private ProjectRepository $projects;

    public function __construct()
    {
        $this->projects = new ProjectRepository();
    }

    public function index(Request $request): Response
    {
        return view('projects/index', ['title' => 'Projets', 'projects' => $this->projects->all()]);
    }

    public function create(Request $request): Response
    {
        return $this->form(['status' => 'draft', 'blocks' => [], 'tools' => [], 'featured' => false, 'sort_order' => 0]);
    }

    public function edit(Request $request): Response
    {
        $project = $this->projects->find((int) $request->params['id']);
        return $project ? $this->form($project) : Response::html('Projet introuvable', 404);
    }

    public function store(Request $request): Response
    {
        [$data, $errors] = $this->validate($request);
        if ($errors) {
            return $this->form($data, $errors, 422);
        }
        $id = $this->projects->save($data);
        flash('Projet créé.');
        return Response::redirect("/projects/$id/edit");
    }

    public function update(Request $request): Response
    {
        $id = (int) $request->params['id'];
        if (!$this->projects->find($id)) {
            return Response::html('Projet introuvable', 404);
        }
        [$data, $errors] = $this->validate($request, $id);
        if ($errors) {
            return $this->form($data + ['id' => $id], $errors, 422);
        }
        $this->projects->save($data, $id);
        flash('Projet enregistré. Pense à publier pour mettre le site à jour.');
        return Response::redirect("/projects/$id/edit");
    }

    public function destroy(Request $request): Response
    {
        $this->projects->delete((int) $request->params['id']);
        flash('Projet supprimé.');
        return Response::redirect('/projects');
    }

    private function form(array $project, array $errors = [], int $status = 200): Response
    {
        $html = \App\Core\View::render('projects/form', [
            'title' => isset($project['id']) ? 'Modifier le projet' : 'Nouveau projet',
            'project' => $project,
            'errors' => $errors,
            'categories' => (new ContentRepository())->categories('project'),
            'blockTypes' => require BASE_PATH . '/app/Blocks/definitions.php',
        ]);
        return Response::html($html, $status);
    }

    /** @return array{0: array, 1: array<string, string>} */
    private function validate(Request $request, ?int $id = null): array
    {
        $errors = [];
        $title = (string) $request->input('title', '');
        $slug = slugify((string) ($request->input('slug') ?: $title));

        $blocksJson = (string) ($request->body['blocks'] ?? '[]');
        $blocks = json_decode($blocksJson ?: '[]', true);
        $blockTypes = require BASE_PATH . '/app/Blocks/definitions.php';

        if ($title === '') {
            $errors['title'] = 'Le titre est obligatoire.';
        }
        if ($slug === '') {
            $errors['slug'] = 'Slug invalide.';
        } elseif ($this->projects->slugExists($slug, $id)) {
            $errors['slug'] = 'Ce slug est déjà utilisé par un autre projet.';
        }
        if (!is_array($blocks) || !array_is_list($blocks)) {
            $errors['blocks'] = 'Les blocs doivent être une liste JSON valide.';
            $blocks = [];
        } else {
            foreach ($blocks as $i => &$block) {
                if (!isset($block['type'], $blockTypes[$block['type']])) {
                    $errors['blocks'] = 'Bloc n°' . ($i + 1) . ' : type inconnu (« ' . ($block['type'] ?? '?') . ' »).';
                    break;
                }
                $block['id'] ??= 'b' . bin2hex(random_bytes(4));
                $block['data'] ??= [];
            }
            unset($block);
        }

        $coverId = (string) $request->input('cover_public_id', '');
        $data = [
            'title' => $title,
            'slug' => $slug,
            'summary' => (string) $request->input('summary', ''),
            'category_slug' => $request->input('category_slug') ?: null,
            'role' => (string) $request->input('role', ''),
            'year' => (string) $request->input('year', ''),
            'context' => (string) $request->input('context', ''),
            'tools' => array_values(array_filter(array_map('trim', explode(',', (string) $request->input('tools', ''))))),
            'cover' => ['publicId' => $coverId ?: null, 'alt' => (string) $request->input('cover_alt', '')],
            'blocks' => $blocks,
            'featured' => $request->input('featured') ? 1 : 0,
            'status' => $request->input('status') === 'published' ? 'published' : 'draft',
            'sort_order' => (int) $request->input('sort_order', 0),
        ];
        if ($errors) {
            $data['blocks_raw'] = $blocksJson; // garde la saisie pour la corriger
        }
        return [$data, $errors];
    }
}
