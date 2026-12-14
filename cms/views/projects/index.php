<header class="page-head">
  <h1>Projets</h1>
  <a class="btn btn-primary" href="<?= e(url('/projects/new')) ?>">Nouveau projet</a>
</header>

<?php if (!$projects): ?>
  <p class="card">Aucun projet. Commence par créer ta première étude de cas.</p>
<?php else: ?>
  <table class="table">
    <thead><tr><th>Titre</th><th>Catégorie</th><th>Statut</th><th>Mis à jour</th><th></th></tr></thead>
    <tbody>
      <?php foreach ($projects as $p): ?>
        <tr>
          <td><a href="<?= e(url("/projects/{$p['id']}/edit")) ?>"><?= e($p['title']) ?></a><?= $p['featured'] ? ' <span class="badge">à la une</span>' : '' ?></td>
          <td><?= e($p['category_slug'] ?? '—') ?></td>
          <td><span class="badge badge-<?= e($p['status']) ?>"><?= $p['status'] === 'published' ? 'Publié' : 'Brouillon' ?></span></td>
          <td><?= e($p['updated_at']) ?></td>
          <td><a href="<?= e(url("/projects/{$p['id']}/edit")) ?>">Modifier</a></td>
        </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
<?php endif; ?>
