<div class="card login">
  <h1>Connexion</h1>
  <?php if ($error): ?><p class="flash flash-error" role="alert"><?= e($error) ?></p><?php endif; ?>
  <form method="post" action="<?= e(url('/login')) ?>" class="stack">
    <?= csrf_field() ?>
    <label>Email <input type="email" name="email" value="<?= e($email) ?>" required autocomplete="username" autofocus></label>
    <label>Mot de passe <input type="password" name="password" required autocomplete="current-password"></label>
    <button type="submit" class="btn btn-primary">Se connecter</button>
  </form>
</div>
