# Pages légales (obligatoires)

Copies de ce qui est servi aujourd’hui sur [shaicompany.com](https://shaicompany.com). Elles restent en ligne sur le VPS ; ce dossier sert de source dans le dépôt, pour ne pas les perdre après le nettoyage du style.

## Contenu

- `1jour1fait/` — pages statiques `/1jour1fait/confidentialite` et `/1jour1fait/privacy` (webroot VPS : `/var/www/shaicompany-1jour1fait`).
- `spa/` — coquille et bundle React actuellement utilisés pour `/privacy`, `/cgu`, `/notianote/privacy`, `/left-to-live/privacy`, `/love-map/privacy` et `/cgu` (et les routes encore listées dans nginx). Fichiers tels que sur `/var/www/shaiscompany` au 1er décembre 2026 (bundle `index-6337543d.js`).
- `src/Legal.tsx` — source lisible des textes légaux du site React, extraite de l’ancien dépôt. Le bundle en production est un peu plus récent (il contient aussi Love Map, ajouté sur le VPS). L’ancien site complet se récupère avec le tag `v1-ancien-site`.
- `app-ads.txt` — identique au fichier servi à la racine (`/app-ads.txt`). Une copie est aussi à la racine du dépôt.

Ne pas supprimer ces fichiers sur le serveur. Le déploiement de la page de maintenance ne doit pas écraser `index.html`, `/assets/` ni `app-ads.txt` du webroot.
