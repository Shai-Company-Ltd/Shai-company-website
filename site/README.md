# Shai Company — site vitrine (local)

Présentation interactive de Shai Company. Le site tourne en local. Il ne remplace pas la page de maintenance, les pages légales, `app-ads.txt` ni `deploy/`.

Le graphisme est une feuille d’impression en peu de couleurs : fond généré en WebGL, tramé par une matrice de Bayer 8×8, qui suit le pointeur et le défilement ; images du logo par diffusion d’erreur (Floyd-Steinberg) ; planches en Bayer, simili ou traits. Palette papier / encre noire / encre directe. `prefers-reduced-motion` fige la trame.

## Lancer

Depuis ce dossier :

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173).

Vérifier la compilation :

```bash
npm run build
npm run preview
```

La prévisualisation de production est sur [http://localhost:4173](http://localhost:4173).

En développement et en `preview`, les liens du pied de page (`/privacy`, `/cgu`, et les pages légales de chaque app) ouvrent les fichiers déjà présents dans le dépôt, sans les modifier. Les assets `/maintenance/…` nécessaires à ces pages sont lus sur place.
