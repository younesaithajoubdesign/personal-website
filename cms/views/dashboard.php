<header class="page-head">
  <h1>Tableau de bord</h1>
</header>

<ul class="stats">
  <li class="card"><strong><?= $counts['projects'] ?></strong> projets</li>
  <li class="card"><strong><?= $counts['gallery'] ?></strong> travaux</li>
  <li class="card"><strong><?= $counts['articles'] ?></strong> articles</li>
  <li class="card"><strong><?= $counts['media'] ?></strong> médias</li>
</ul>

<section class="card">
  <h2>Publication</h2>
  <p>Mode : <code><?= e($publisher) ?></code>
    <?= $publisher === 'github' ? '— commit dans GitHub, puis Netlify reconstruit le site.' : '— écriture locale dans frontend/public/content.' ?></p>
  <?php if ($lastPublication): ?>
    <p>Dernière publication : <?= e($lastPublication['created_at']) ?> —
      <span class="badge badge-<?= e($lastPublication['status']) ?>"><?= e($lastPublication['status']) ?></span>
      <?= e($lastPublication['message']) ?></p>
  <?php else: ?>
    <p>Aucune publication pour l'instant.</p>
  <?php endif; ?>
</section>
