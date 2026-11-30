# Site de Shai Company

Site vitrine statique de [shaicompany.com](https://shaicompany.com). Français, HTML et CSS, presque sans JavaScript.

Les textes des applications viennent du site déjà en ligne et des pages légales existantes. Rien n’a été inventé (statistiques, avis, fonctionnalités).

## Déploiement

Le dossier de ce dépôt est la source. Sur le VPS, la racine web est `/var/www/shaicompany`. La configuration nginx se trouve dans `deploy/nginx-shaicompany.com.conf`.

Les commandes de retour arrière sont dans `deploy/REVERT.md`.

## Pages légales

- `/privacy` et `/cgu` — site institutionnel (textes repris de l’ancien site ; le nom de domaine cité est désormais shaicompany.com)
- `/love-map/privacy` et `/love-map/cgu` — Love Map (textes d’origine, y compris les mentions de shaiscompany.com)
- `/notianote/privacy`, `/notianote/cgu`, `/left-to-live/privacy`, `/left-to-live/cgu`
- `/fuel-tracker/privacy` et `/fuel-tracker/cgu` redirigent en 301 vers fueltracker.fr
- `/app-ads.txt` et `/fuel-tracker/data/` restent inchangés
