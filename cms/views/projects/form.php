<?php
$isEdit = isset($project['id']);
$action = $isEdit ? "/projects/{$project['id']}" : '/projects';
$err = static fn (string $k) => isset($errors[$k]) ? '<span class="error">' . e($errors[$k]) . '</span>' : '';
$blocksValue = $project['blocks_raw'] ?? json_encode($project['blocks'] ?? [], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
?>
<header class="page-head">
  <h1><?= e($title) ?></h1>
  <a href="<?= e(url('/projects')) ?>">← Tous les projets</a>
</header>

<?php if ($errors): ?>
  <p class="flash flash-error" role="alert">Le formulaire contient des erreurs.</p>
<?php endif; ?>

<form method="post" action="<?= e(url($action)) ?>" class="form-grid">
  <?= csrf_field() ?>

  <div class="stack">
    <section class="card stack">
      <h2>Informations</h2>
      <label>Titre * <input name="title" value="<?= e($project['title'] ?? '') ?>" required><?= $err('title') ?></label>
      <label>Slug (URL) <input name="slug" value="<?= e($project['slug'] ?? '') ?>" placeholder="généré depuis le titre"><?= $err('slug') ?></label>
      <label>Résumé <textarea name="summary" rows="3"><?= e($project['summary'] ?? '') ?></textarea></label>
      <div class="row">
        <label>Rôle <input name="role" value="<?= e($project['role'] ?? '') ?>"></label>
        <label>Année <input name="year" value="<?= e($project['year'] ?? '') ?>"></label>
        <label>Contexte <input name="context" value="<?= e($project['context'] ?? '') ?>"></label>
      </div>
      <label>Outils (séparés par des virgules) <input name="tools" value="<?= e(implode(', ', $project['tools'] ?? [])) ?>"></label>
      <div class="row">
        <label>Couverture — public ID Cloudinary <input name="cover_public_id" value="<?= e($project['cover']['publicId'] ?? '') ?>" placeholder="portfolio/projects/coral-cover"></label>
        <label>Texte alternatif <input name="cover_alt" value="<?= e($project['cover']['alt'] ?? '') ?>"></label>
      </div>
    </section>

    <section class="card stack">
      <h2>Contenu (blocs)</h2>
      <p class="hint">Éditeur provisoire en JSON. L'éditeur visuel de blocs remplacera ce champ (phase 3).</p>
      <div class="block-tools">
        <?php foreach ($blockTypes as $type => $def): ?>
          <button type="button" class="chip" data-block="<?= e($type) ?>" data-fields="<?= e(json_encode($def['fields'])) ?>">+ <?= e($def['label']) ?></button>
        <?php endforeach; ?>
      </div>
      <textarea name="blocks" id="blocks" rows="18" class="code" spellcheck="false"><?= e($blocksValue) ?></textarea>
      <?= $err('blocks') ?>
    </section>
  </div>

  <aside class="stack">
    <section class="card stack">
      <h2>Publication</h2>
      <label>Statut
        <select name="status">
          <option value="draft" <?= ($project['status'] ?? '') === 'draft' ? 'selected' : '' ?>>Brouillon</option>
          <option value="published" <?= ($project['status'] ?? '') === 'published' ? 'selected' : '' ?>>Publié</option>
        </select>
      </label>
      <label>Catégorie
        <select name="category_slug">
          <option value="">—</option>
          <?php foreach ($categories as $c): ?>
            <option value="<?= e($c['slug']) ?>" <?= ($project['category_slug'] ?? '') === $c['slug'] ? 'selected' : '' ?>><?= e($c['label']) ?></option>
          <?php endforeach; ?>
        </select>
      </label>
      <label>Ordre d'affichage <input type="number" name="sort_order" value="<?= e($project['sort_order'] ?? 0) ?>"></label>
      <label class="check"><input type="checkbox" name="featured" value="1" <?= !empty($project['featured']) ? 'checked' : '' ?>> Mettre à la une (accueil)</label>
      <button type="submit" class="btn btn-primary">Enregistrer</button>
    </section>
  </aside>
</form>

<?php if ($isEdit): ?>
  <form method="post" action="<?= e(url("/projects/{$project['id']}/delete")) ?>" onsubmit="return confirm('Supprimer définitivement ce projet ?')" class="danger-zone">
    <?= csrf_field() ?>
    <button type="submit" class="btn btn-danger">Supprimer le projet</button>
  </form>
<?php endif; ?>

<script>
  // Ajoute un modèle de bloc vide à la fin de la liste JSON.
  const textarea = document.getElementById('blocks')
  const empty = { text: '', textarea: '', number: null, list: [], image: { publicId: '', alt: '' }, tree: { label: '', children: [] } }
  document.querySelectorAll('[data-block]').forEach((btn) => {
    btn.addEventListener('click', () => {
      let blocks
      try { blocks = JSON.parse(textarea.value || '[]') } catch { return alert('Corrige d\'abord le JSON existant.') }
      const data = Object.fromEntries(Object.entries(JSON.parse(btn.dataset.fields)).map(([k, t]) => [k, structuredClone(empty[t])]))
      blocks.push({ id: 'b' + Math.random().toString(16).slice(2, 10), type: btn.dataset.block, data })
      textarea.value = JSON.stringify(blocks, null, 2)
      textarea.focus()
    })
  })
</script>
