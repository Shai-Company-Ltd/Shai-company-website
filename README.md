# Site de Shai Company

Dépôt du site [shaicompany.com](https://shaicompany.com).

Le site public est une **page de maintenance** (refonte en cours), dans le style de la [page de maintenance Stadtpuls](https://github.com/technologiestiftung/stadtpuls-maintenance-page) (Technologiestiftung Berlin, licence MIT — voir `NOTICE`) : fond violet, logo couleur Shai Company. Les textes, le logo et l’image d’arrière-plan sont ceux de Shai Company. Aucun logo ni texte de Stadtpuls, du CityLAB ou de Berlin n’est repris.

Les pages légales sont des pages HTML statiques, au même graphisme. Leurs textes sont ceux qui étaient déjà en ligne.

## Ancien site

L’ancien site vitrine React n’est plus dans `main` ni sur le serveur. Il est conservé par le tag annoté **[`v1-ancien-site`](https://github.com/Shai-Company-Ltd/Shai-company-website/releases/tag/v1-ancien-site)**.

```bash
git checkout v1-ancien-site
```

## Contenu de `main`

- `index.html` / `maintenance.html` et le dossier `maintenance/` : page d’accueil actuellement en ligne
- `legal/` : pages légales statiques (voir `legal/README.md`)
- `app-ads.txt` : fichier AdMob servi à la racine
- `NOTICE` : attribution MIT de la mise en page Stadtpuls
- `deploy/` : notes de déploiement, extrait nginx, captures d’écran

Pages légales : `/privacy`, `/cgu`, `/notianote/privacy`, `/notianote/cgu`, `/left-to-live/privacy`, `/left-to-live/cgu`, `/love-map/privacy`, `/love-map/cgu`, `/fuel-tracker/privacy`, `/fuel-tracker/cgu`, `/1jour1fait/confidentialite`, `/1jour1fait/privacy`.

## Déploiement (VPS)

Le site tourne sur le VPS (`141.11.185.92`), vhost nginx `shaicompany.com`. La racine web historique est `/var/www/shaiscompany`. L’accueil est servi par `location = /` → `maintenance.html`.

**Ne pas** déployer l’`index.html` du dépôt par-dessus un ancien bundle SPA s’il était encore là : cet `index.html` est une copie de la page de maintenance. Le SPA ne doit plus être servi.

1. Sauvegarder le vhost, le webroot (y compris `index.html` / `assets/` s’ils existent encore) et `/var/www/shaicompany-1jour1fait`.
2. Copier `maintenance.html` vers `/var/www/shaiscompany/maintenance.html`.
3. Copier le dossier `maintenance/` vers `/var/www/shaiscompany/maintenance/` (y compris `styles.v20261201d.css` — le nom versionné évite le cache navigateur).
4. Copier `legal/privacy`, `legal/cgu`, `legal/notianote`, `legal/left-to-live`, `legal/love-map`, `legal/fuel-tracker` vers les mêmes chemins sous `/var/www/shaiscompany/`.
5. Copier `legal/1jour1fait/*.html` vers `/var/www/shaicompany-1jour1fait/`.
6. Retirer le SPA (`/var/www/shaiscompany/index.html` du bundle React et `/var/www/shaiscompany/assets/`). Ne pas toucher à `app-ads.txt`.
7. Remplacer le bloc nginx qui envoyait les routes légales vers le SPA par les emplacements statiques (voir `deploy/nginx-legal-excerpt.conf`). `nginx -t` puis recharger.
8. Vérifier `https://shaicompany.com/` et toutes les routes légales (en ciblant l’IP du VPS), ainsi que les autres vhosts.

Contact : [contact@shaicompany.com](mailto:contact@shaicompany.com)
