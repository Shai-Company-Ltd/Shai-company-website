# Revenir en arrière (page de maintenance)

Les sauvegardes VPS (horloge du serveur, probablement UTC) :

- `/root/backup-maintenance-20261201-1525` — page crème précédente (avant le premier déploiement Stadtpuls)
- Une nouvelle sauvegarde est créée à chaque déploiement de la page d’accueil (voir le rapport de déploiement).

```bash
# depuis le VPS, en root — restaurer le maintenance.html sauvegardé
cp /root/backup-maintenance-<horodatage>/maintenance.html /var/www/shaiscompany/maintenance.html
# le vhost n’est modifié que s’il l’a été lors du déploiement ; une copie est dans le même dossier
```

Ne pas restaurer un ancien `index.html` par-dessus le SPA si la sauvegarde ne le contient pas. Les pages légales et `app-ads.txt` ne doivent pas être touchés.
