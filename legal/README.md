# Pages légales

Pages statiques, au même graphisme que la page de maintenance (violet Stadtpuls). Les textes sont ceux qui étaient en ligne (extraits du site au 1er décembre 2026), sans réécriture.

| URL | Fichier dans le dépôt |
|---|---|
| `/privacy` | `legal/privacy/index.html` |
| `/cgu` | `legal/cgu/index.html` |
| `/notianote/privacy`, `/notianote/cgu` | `legal/notianote/…` |
| `/left-to-live/privacy`, `/left-to-live/cgu` | `legal/left-to-live/…` |
| `/love-map/privacy`, `/love-map/cgu` | `legal/love-map/…` |
| `/fuel-tracker/privacy`, `/fuel-tracker/cgu` | `legal/fuel-tracker/…` |
| `/1jour1fait/confidentialite`, `/1jour1fait/privacy` | `legal/1jour1fait/…` |

Sur le VPS, copier `legal/privacy` vers `/var/www/shaiscompany/privacy`, et de même pour `cgu`, `notianote`, `left-to-live`, `love-map`, `fuel-tracker`. Les pages 1 jour 1 fait vont dans `/var/www/shaicompany-1jour1fait/`.

L’ancien site React (et le bundle qui servait ces pages) est conservé par le tag `v1-ancien-site`.
