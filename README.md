# observatoire

Fonctions JavaScript et CSS communes aux tableaux de bord et fiches territoires de l'Observatoire des Territoires (charts Handlebars de Superset 6).

## Appel depuis un chart Handlebars

Le chart contient une `<iframe srcdoc='...'>` (même méthode que la carte Leaflet) qui charge le package via jsDelivr :

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/DGOM-git/observatoire@main/dist/observatoire.css">
<script src="https://cdn.jsdelivr.net/gh/DGOM-git/observatoire@main/dist/observatoire.js"></script>
```

Exemple complet : `test/chart_test_handlebars.hbs`.

## Fonctions (`window.OBS`)

| Fonction | Rôle |
|---|---|
| `OBS.formatNombre(v, decimales)` | nombre au format fr-FR |
| `OBS.formatPct(v, decimales)` | pourcentage au format fr-FR |
| `OBS.kpi(el, {libelle, valeur, unite, decimales, annee})` | carte chiffre clé |
| `OBS.tableau(el, lignes, colonnes?)` | tableau des enregistrements |
| `OBS.bandeauTest(el, lignes)` | bandeau de diagnostic |

## Mise à jour

- Les charts appellent la branche **`main`** : tout ce qui est poussé sur `main` s'applique à tous les tableaux de bord qui utilisent le package.
- jsDelivr garde `@main` en cache jusqu'à 12 h. Après un push, vider le cache des fichiers modifiés en ouvrant :
  - https://purge.jsdelivr.net/gh/DGOM-git/observatoire@main/dist/observatoire.js
  - https://purge.jsdelivr.net/gh/DGOM-git/observatoire@main/dist/observatoire.css
- Le dépôt doit être **public** : jsDelivr ne sert pas les dépôts privés.
