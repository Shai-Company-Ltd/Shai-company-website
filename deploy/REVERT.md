# Retour à l’ancien site

Le déploiement crée une archive horodatée sur le VPS, typiquement :

`/root/backup-site-YYYYMMDD-HHMM/`

Elle contient au moins :

- `nginx-shaicompany.com` — le vhost tel qu’il était
- `www-shaiscompany/` ou une copie de l’ancienne racine
- éventuellement le vhost déjà présent dans `/etc/nginx/sites-available/shaicompany.com.bak-<timestamp>`

Commandes exactes (à ajuster si le timestamp diffère — le chemin réel est indiqué dans le compte-rendu de déploiement) :

```bash
# En root sur le VPS 141.11.185.92
TS=TIMESTAMP_ICI
cp /root/backup-site-$TS/nginx-shaicompany.com /etc/nginx/sites-available/shaicompany.com
# Si une copie de la racine SPA a aussi été prise :
# rsync -a /root/backup-site-$TS/www-shaiscompany/ /var/www/shaiscompany/
nginx -t && systemctl reload nginx
```

L’ancienne racine SPA `/var/www/shaiscompany` n’est pas écrasée par cette refonte (nouvelle racine : `/var/www/shaicompany`). Remettre le vhost suffit donc à revenir à l’état précédent (y compris la page de maintenance, si le backup a été pris pendant cette période).

Pour servir à nouveau le SPA sans la page de maintenance, il faudrait en plus retirer le `location = /` vers `maintenance.html` dans le vhost restauré, puis `nginx -t && systemctl reload nginx`.
