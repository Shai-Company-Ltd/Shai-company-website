# Site de Shai Company

Dépôt du site [shaicompany.com](https://shaicompany.com).

Le site public est pour le moment une **page de maintenance** (refonte en cours). Les pages légales (`/privacy`, `/cgu`, Love Map, 1 jour 1 fait, etc.) restent disponibles sur le serveur.

## Contenu

- `index.html` / `maintenance.html` et le dossier `maintenance/` : page actuellement en ligne
- `archive/` : ancien site React (vitrine Vite) et fichiers associés, conservés pour l’historique
- `NOTICE` : attribution de la mise en page, adaptée de la [page de maintenance Stadtpuls](https://github.com/technologiestiftung/stadtpuls-maintenance-page) (Technologiestiftung Berlin, licence MIT)

Les textes, le logo et l’image d’arrière-plan sont ceux de Shai Company. Aucun logo ni texte de Stadtpuls, du CityLAB ou de Berlin n’est repris.

## Déploiement (VPS)

Le site tourne sur le VPS (`141.11.185.92`), vhost nginx `shaicompany.com`. La racine web du site historique est `/var/www/shaiscompany`. La page d’accueil est servie par `location = /` → `maintenance.html`. Ne pas retirer les autres routes (`/privacy`, `/cgu`, `/app-ads.txt`, `/1jour1fait/*`, pages Love Map, etc.).

1. Sauvegarder le vhost et, au besoin, `maintenance.html` actuel :
   `cp /etc/nginx/sites-available/shaicompany.com /root/backup-maintenance-<horodatage>/`
2. Copier `maintenance.html` vers `/var/www/shaiscompany/maintenance.html`
3. Copier le dossier `maintenance/` vers `/var/www/shaiscompany/maintenance/`
4. Si le vhost n’a pas été modifié, un `nginx -t` / reload n’est pas nécessaire. Sinon, tester puis recharger nginx.
5. Vérifier `https://shaicompany.com/` (en ciblant l’IP du VPS) ainsi que les routes légales et les autres vhosts.

Contact : [contact@shaicompany.com](mailto:contact@shaicompany.com)
