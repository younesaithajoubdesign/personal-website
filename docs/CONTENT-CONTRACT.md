# Contrat de contenu (CMS → front)

Le CMS génère ces fichiers dans `frontend/public/content/`. Le front les lit via `src/lib/content.js`.
**Toute modification de format doit être faite des deux côtés dans le même commit.**

| Fichier | Contenu |
| --- | --- |
| `site.json` | `owner`, `socials`, `home` (hero, intro), `designTokens`, `generatedAt` |
| `about.json` | `intro`, `skillsTitle`, `disciplines[]`, `tools[]`, `experience[]`, `studies[]`, `softSkills[]` |
| `projects.json` | `categories[] {slug,label}`, `items[] {slug,title,summary,category,featured,cover}` |
| `projects/<slug>.json` | `slug,title,summary,role,year,context,tools[],cover,blocks[]` |
| `gallery.json` | `categories[]`, `items[] {id,title,description,type,typeLabel,ratio,image,skills[],tools[],related[]}` |
| `articles.json` | `items[] {slug,title,excerpt,publishedAt,tags[]}` |
| `articles/<slug>.json` | `slug,title,excerpt,publishedAt,cover,blocks[]` |

## Image

```json
{ "publicId": "portfolio/projects/coral-cover", "alt": "Coral app on a phone", "width": 1600, "height": 900 }
```
Sans `publicId`, le front affiche un emplacement neutre (utile pendant la rédaction).

## Blocs

```json
{ "id": "b1a2c3d4", "type": "persona", "data": { "...": "..." } }
```

| type | data |
| --- | --- |
| `heading` | `text`, `level` (2 ou 3) |
| `text` | `text` (paragraphes séparés par une ligne vide — texte brut, jamais de HTML) |
| `image` | `image`, `caption` |
| `quote` | `text`, `source` |
| `list` | `items[]`, `ordered` |
| `persona` | `name, age, occupation, photo, quote, bio, goals[], frustrations[], needs[]` |
| `empathyMap` | `subject, says[], thinks[], does[], feels[]` |
| `mindmap` | `root: { label, children: [ {label, children} ] }` |

Ajouter un type : `cms/app/Blocks/definitions.php` + un composant dans `frontend/src/components/blocks/` + une ligne dans `registry.js`.
