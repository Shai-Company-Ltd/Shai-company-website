# Site de Shai Company

Dépôt du site [shaicompany.com](https://shaicompany.com).

Le site public est pour le moment une **page de maintenance** (refonte en cours), thème noir, d’après la mise en page de la [page de maintenance Stadtpuls](https://github.com/technologiestiftung/stadtpuls-maintenance-page) (Technologiestiftung Berlin, licence MIT — voir `NOTICE`). Les textes, le logo et l’image d’arrière-plan sont ceux de Shai Company. Aucun logo ni texte de Stadtpuls, du CityLAB ou de Berlin n’est repris.

## Ancien site

L’ancien site vitrine React n’est plus dans `main`. Il est conservé par le tag annoté **[`v1-ancien-site`](https://github.com/Shai-Company-Ltd/Shai-company-website/releases/tag/v1-ancien-site)** (dernier état avant la page de maintenance).

```bash
git checkout v1-ancien-site
```

## Contenu de `main`

- `index.html` / `maintenance.html` et le dossier `maintenance/` : page actuellement en ligne (accueil)
- `legal/` : copies des pages légales obligatoires (voir `legal/README.md`)
- `app-ads.txt` : fichier AdMob servi à la racine
- `NOTICE` : attribution MIT de la mise en page Stadtpuls
- `deploy/` : notes de déploiement, extrait nginx, captures d’écran

Pages légales toujours servies sur le VPS : `/privacy`, `/cgu`, `/notianote/privacy`, `/left-to-live/privacy`, `/love-map/privacy`, `/love-map/cgu`, `/1jour1fait/confidentialite`, `/1jour1fait/privacy`.

## Déploiement (VPS)

Le site tourne sur le VPS (`141.11.185.92`), vhost nginx `shaicompany.com`. La racine web historique est `/var/www/shaiscompany`. L’accueil est servi par `location = /` → `maintenance.html`. **Ne pas retirer ni écraser** les autres routes (`/privacy`, `/cgu`, `/app-ads.txt`, `/1jour1fait/*`, pages Love Map, etc.) ni le bundle SPA (`index.html`, `/assets/`) qui les sert.

1. Sauvegarder le vhost et `maintenance.html` actuel, par exemple :  
   `mkdir -p /root/backup-maintenance-<horodatage> && cp /etc/nginx/sites-available/shaicompany.com /var/www/shaiscompany/maintenance.html /root/backup-maintenance-<horodatage>/`
2. Copier `maintenance.html` vers `/var/www/shaiscompany/maintenance.html`
3. Copier le contenu de `maintenance/` (styles, polices, images, vendor, `manifest.json`) vers `/var/www/shaiscompany/maintenance/`
4. Ne pas déployer `index.html` du dépôt par-dessus le `index.html` du SPA. Si le vhost n’a pas été modifié, un `nginx -t` / reload n’est pas nécessaire.
5. Vérifier `https://shaicompany.com/` (en ciblant l’IP du VPS) ainsi que les routes légales et les autres vhosts.

Contact : [contact@shaicompany.com](mailto:contact@shaicompany.com)
