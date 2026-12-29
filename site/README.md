# Shai Company — site vitrine (local)

Présentation de Shai Company : la holding, la société française et les applications du groupe. Le site tourne en local et ne remplace ni la page de maintenance, ni les pages légales, ni `app-ads.txt`, ni `deploy/`.

## Direction

- Palette tirée du logo S : bleu nuit, indigo, violet `#8330FF`, magenta, lilas clair. Fond blanc, une seule typographie (Geist), grille de 4 px.
- La trame (Bayer 8×8) sert d’accent : logo du haut de page, logos des apps, dôme du contact, bande de pixels du pied de page. Le reste est sobre.
- Organisation : schéma Shai Company → Shai Company France SAS → NotiaNote (App, IA, Éducation), Left to Live, Bitixe ; Kesag → Fuel Tracker, ProbaGoal. Chaque niveau a une largeur fixe, les parents sont centrés sur leurs enfants. Sur mobile, le schéma devient une liste indentée.
- Portefeuille : liste sobre groupée par entité (Shai Company France SAS : NotiaNote avec App, IA et Éducation ; Left to Live ; Bitixe. Kesag : Fuel Tracker, ProbaGoal), logos en couleur, nom, description, statut, domaine et liens vérifiés.
- `prefers-reduced-motion` : animations d’entrée et lignes animées désactivées.

Les sources de chaque fait sont en commentaire dans `src/content.ts`. Seuls les liens qui répondent en 200 (vérifiés le 14 décembre 2026) sont proposés ; les pages Google Play de NotiaNote (404) et de Fuel Tracker (non publique) ne le sont pas.

## Lancer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build && npm run preview   # http://localhost:4173
```

En dev et en preview, les liens du pied de page (`/privacy`, `/cgu` et les pages légales des apps) ouvrent les fichiers du dépôt sans les modifier.
