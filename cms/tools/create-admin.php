<?php

declare(strict_types=1);

/*
 * Crée (ou met à jour) le compte administrateur.
 * Local : php tools/create-admin.php email@exemple.com "Ton Nom"
 * InfinityFree n'a pas de terminal : lance-le en local avec --sql pour obtenir
 * la requête SQL à coller dans phpMyAdmin.
 */
if (PHP_SAPI !== 'cli') {
    exit("CLI uniquement.\n");
}

[$script, $email, $name] = $argv + [null, null, 'Admin'];
$printSql = in_array('--sql', $argv, true);

if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    exit("Usage : php tools/create-admin.php email \"Nom\" [--sql]\n");
}

echo 'Mot de passe (12 caractères min.) : ';
system('stty -echo 2>/dev/null');
$password = trim((string) fgets(STDIN));
system('stty echo 2>/dev/null');
echo "\n";

if (strlen($password) < 12) {
    exit("Mot de passe trop court.\n");
}

$hash = password_hash($password, PASSWORD_DEFAULT);

if ($printSql) {
    $q = static fn(string $v): string => "'" . str_replace("'", "''", $v) . "'";
    printf(
        "INSERT INTO users (email, name, password_hash) VALUES (%s, %s, %s)\n  ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash);\n",
        $q($email),
        $q($name),
        $q($hash),
    );
    exit(0);
}

require dirname(__DIR__) . '/app/bootstrap.php';
App\Core\Database::query(
    'INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash)',
    [$email, $name, $hash],
);
echo "Compte administrateur prêt : $email\n";
