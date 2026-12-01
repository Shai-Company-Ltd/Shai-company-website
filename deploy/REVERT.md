# Revenir en arrière

Sauvegarde VPS de ce déploiement (horloge serveur, probablement UTC) : voir le rapport, dossier `/root/backup-legal-static-<horodatage>/`.

Elle contient le vhost nginx, l’ancien `maintenance.html`, le dossier `maintenance/`, le SPA (`index.html`, `assets/`), `maintenance-blanc/` s’il était présent, et une copie de `/var/www/shaicompany-1jour1fait`.

```bash
# depuis le VPS, en root — exemple
BK=/root/backup-legal-static-<horodatage>
cp "$BK/nginx-shaicompany.com" /etc/nginx/sites-available/shaicompany.com
nginx -t && systemctl reload nginx
# restaurer le webroot sauvegardé (SPA + ancienne page d’accueil)
# cp -a "$BK/www-shaiscompany/." /var/www/shaiscompany/
# cp -a "$BK/www-1jour1fait/." /var/www/shaicompany-1jour1fait/
```

L’ancien site React complet est aussi dans le tag git `v1-ancien-site`.
