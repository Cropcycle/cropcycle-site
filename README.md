# cropcycle.fr

Site de présentation de Cropcycle, publié par Netlify à chaque envoi sur `main`.
Une branche ou une pull request donne un aperçu sur une adresse Netlify à part, sans toucher au site en ligne.

## Ce qui se change où

| Pour changer… | Fichier |
| --- | --- |
| Les textes de la page | `index.html` |
| Un module (ajout, passage « à venir » → « dans la bêta ») | `modules.js` : une entrée par module |
| Le logo (en-tête, pied de page, onglet) | `logo.js` : le dessin `LOGO_SVG` |
| Mentions légales et données personnelles | `mentions-legales.html` |
| Les polices (servies par le site, licence OFL) | `polices/` |

## Avant le lancement public

Le site est caché aux moteurs de recherche. Le jour du lancement, retirer la ligne `robots` en haut de `index.html` et supprimer le fichier `_headers`.

## Formulaire

Le formulaire « beta » est reçu par Netlify Forms (détection des formulaires activée dans Netlify). Le champ caché `piege` sert d'anti-robot.

## Dépôt public

Ce dépôt est public : il ne contient que ce que le site montre déjà. N'y mettez jamais de données d'exploitation, de code du logiciel, d'identifiants ni d'informations personnelles.
