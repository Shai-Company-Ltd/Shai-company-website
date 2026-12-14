# Shai Company — site vitrine (local)

Présentation interactive de Shai Company : la holding, la société française et les applications du groupe. Le site tourne en local et ne remplace ni la page de maintenance, ni les pages légales, ni `app-ads.txt`, ni `deploy/`.

## Direction

- Palette tirée du logo S : nuit bleu marine, indigo, violet `#8330FF`, magenta, lilas clair.
- Haut de page en WebGL : le S et une grande orbite tramés (Bayer 8×8) dans ces six couleurs. Le pointeur éclaire et déforme la trame, le logo se forme au chargement et se dissout au défilement.
- Structure : schéma holding → SAS → apps. Survol ou toucher d’un nœud : le chemin s’allume, la « lune » de l’orbite le parcourt, le panneau affiche les faits et leur source.
- Applications : rangée pleine largeur épinglée (défilement vertical ou glisser). Chaque logo est tramé en lilas et passe en couleur quand l’app est au centre ou survolée. Sur mobile, défilement horizontal natif.
- `prefers-reduced-motion` : trame figée, pas d’épinglage, pas d’animations d’entrée.

Les sources de chaque fait sont en commentaire dans `src/content.ts`. Les logos des apps sont dans `public/apps/` (fonds transparents).

## Lancer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build && npm run preview   # http://localhost:4173
```

En dev et en preview, les liens du pied de page (`/privacy`, `/cgu` et les pages légales des apps) ouvrent les fichiers du dépôt sans les modifier.
