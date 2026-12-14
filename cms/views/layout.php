<?php
/** @var string $content */
$user = App\Core\Auth::user();
$flash = flash();
$path = App\Core\Request::capture()->path;
$nav = [
    ['/', 'Tableau de bord', true],
    ['/projects', 'Projets', true],
    ['/gallery', 'Galerie', false],
    ['/articles', 'Articles', false],
    ['/media', 'Médias', false],
    ['/pages', 'Pages (Accueil, About)', false],
    ['/design-system', 'Design system', false],
    ['/settings', 'Réglages', false],
];
?>
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title><?= e($title ?? 'CMS') ?> — CMS Portfolio</title>
  <link rel="stylesheet" href="<?= e(url('/assets/admin.css')) ?>">
</head>
<body>
  <div class="shell">
    <aside class="sidebar">
      <p class="brand">Portfolio <span>CMS</span></p>
      <nav aria-label="CMS">
        <ul>
          <?php foreach ($nav as [$href, $label, $ready]): ?>
            <?php $active = $href === '/' ? $path === '/' : str_starts_with($path, $href); ?>
            <li>
              <?php if ($ready): ?>
                <a href="<?= e(url($href)) ?>" <?= $active ? 'aria-current="page"' : '' ?>><?= e($label) ?></a>
              <?php else: ?>
                <span class="soon"><?= e($label) ?> <small>bientôt</small></span>
              <?php endif; ?>
            </li>
          <?php endforeach; ?>
        </ul>
      </nav>
      <form method="post" action="<?= e(url('/publish')) ?>" class="publish">
        <?= csrf_field() ?>
        <button type="submit" class="btn btn-primary">Publier le site</button>
      </form>
      <div class="me">
        <span><?= e($user['name'] ?? '') ?></span>
        <form method="post" action="<?= e(url('/logout')) ?>">
          <?= csrf_field() ?>
          <button type="submit" class="link">Déconnexion</button>
        </form>
      </div>
    </aside>

    <main class="main">
      <?php if ($flash): ?>
        <p class="flash flash-<?= e($flash['type']) ?>" role="status"><?= e($flash['message']) ?></p>
      <?php endif; ?>
      <?= $content ?>
    </main>
  </div>
</body>
</html>
