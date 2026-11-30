#!/bin/bash
# Déploie le site statique sur le VPS. Ne pas lancer en --delete sur d'autres vhosts.
# Usage (depuis la machine de build) :
#   SSHPASS="$VPS_SSH_PASSWORD" ./deploy/deploy-vps.sh
set -euo pipefail
HOST=141.11.185.92
USER=root
SSHPASS_BIN="${SSHPASS_BIN:-/home/box/.local/bin/sshpass}"
KNOWN="${KNOWN_HOSTS:-/home/box/.ssh/known_hosts_vps}"
SITE_SRC="${SITE_SRC:-}"
if [ -z "$SITE_SRC" ]; then
  if [ -d ./www ]; then SITE_SRC=./www
  elif [ -f ./index.html ]; then SITE_SRC=.
  else echo "SITE_SRC introuvable" >&2; exit 1; fi
fi
if [ -z "${VPS_SSH_PASSWORD:-}${SSHPASS:-}" ]; then
  echo "Il manque VPS_SSH_PASSWORD ou SSHPASS dans l'environnement." >&2
  exit 1
fi
# Prefer VPS_SSH_PASSWORD as specified
if [ -n "${VPS_SSH_PASSWORD:-}" ]; then
  export SSHPASS="$VPS_SSH_PASSWORD"
fi
RSH="$SSHPASS_BIN -e ssh -o PreferredAuthentications=password -o StrictHostKeyChecking=yes -o UserKnownHostsFile=$KNOWN"
ssh_cmd() { $RSH "$USER@$HOST" "$@"; }

TS=$(ssh_cmd 'date +%Y%m%d-%H%M')
echo "timestamp=$TS"
ssh_cmd "bash -s" << REMOTE
set -euo pipefail
TS='$TS'
mkdir -p /root/backup-site-\$TS
cp /etc/nginx/sites-available/shaicompany.com /root/backup-site-\$TS/nginx-shaicompany.com
cp /etc/nginx/sites-available/shaicompany.com /etc/nginx/sites-available/shaicompany.com.bak-\$TS
# Ancienne racine SPA conservée ; on archive aussi une copie légère de l'index
mkdir -p /root/backup-site-\$TS/www-shaiscompany
if [ -d /var/www/shaiscompany ]; then
  rsync -a --exclude 'assets/*.js' /var/www/shaiscompany/ /root/backup-site-\$TS/www-shaiscompany/ || true
  # le bundle JS est volumineux : on le recopie tout de même pour un revert fidèle
  rsync -a /var/www/shaiscompany/ /root/backup-site-\$TS/www-shaiscompany/
fi
if [ -d /var/www/shaicompany ]; then
  rsync -a /var/www/shaicompany/ /root/backup-site-\$TS/www-shaicompany-previous/ || true
fi
mkdir -p /var/www/shaicompany
echo "backup=/root/backup-site-\$TS"
REMOTE

# sync site (pas de --delete hors de cette racine neuve ; --delete seulement dans /var/www/shaicompany)
rsync -a --delete \
  --exclude 'screenshots/' --exclude 'deploy/' --exclude '*.md' --exclude '.git/' \
  -e "$RSH" \
  "$SITE_SRC/" "$USER@$HOST:/var/www/shaicompany/"

# nginx vhost
NGINX_SRC=./deploy/nginx-shaicompany.com.conf
if [ ! -f "$NGINX_SRC" ]; then NGINX_SRC=/workspace/shaicompany-site/deploy/nginx-shaicompany.com.conf; fi
rsync -a -e "$RSH" "$NGINX_SRC" "$USER@$HOST:/etc/nginx/sites-available/shaicompany.com"

ssh_cmd "bash -s" << 'REMOTE'
set -euo pipefail
nginx -t
systemctl reload nginx
# Vérifications de base
echo "--- local nginx verify ---"
REMOTE

echo "deploy ok, backup=/root/backup-site-$TS"
