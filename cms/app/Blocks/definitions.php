<?php
declare(strict_types=1);

/*
 * Définitions des blocs de contenu (projets et articles).
 * Chaque type doit avoir un composant React du même nom dans
 * frontend/src/components/blocks/registry.js.
 *
 * Champs : text | textarea | number | list (une valeur par ligne) | image | tree
 * Ces définitions serviront à générer automatiquement les formulaires de l'éditeur de blocs.
 */
return [
    'heading' => [
        'label' => 'Titre de section',
        'fields' => ['text' => 'text', 'level' => 'number'],
    ],
    'text' => [
        'label' => 'Texte',
        'fields' => ['text' => 'textarea'],
    ],
    'image' => [
        'label' => 'Image',
        'fields' => ['image' => 'image', 'caption' => 'text'],
    ],
    'quote' => [
        'label' => 'Citation',
        'fields' => ['text' => 'textarea', 'source' => 'text'],
    ],
    'list' => [
        'label' => 'Liste',
        'fields' => ['items' => 'list'],
    ],
    'persona' => [
        'label' => 'Persona',
        'group' => 'ux',
        'fields' => [
            'name' => 'text', 'age' => 'number', 'occupation' => 'text', 'photo' => 'image',
            'quote' => 'text', 'bio' => 'textarea', 'goals' => 'list', 'frustrations' => 'list', 'needs' => 'list',
        ],
    ],
    'empathyMap' => [
        'label' => "Carte d'empathie",
        'group' => 'ux',
        'fields' => ['subject' => 'text', 'says' => 'list', 'thinks' => 'list', 'does' => 'list', 'feels' => 'list'],
    ],
    'mindmap' => [
        'label' => 'Mind map',
        'group' => 'ux',
        'fields' => ['root' => 'tree'],
    ],
];
