# Inventaire et sources

## Produits présentés

| Produit | Pourquoi il est là | Description | Liens vérifiés (30 nov. 2026) |
|---|---|---|---|
| NotiaNote | Site actuel (bundle `index-6337543d.js`) + notianote.fr | Texte du site actuel | https://notianote.fr (200), App Store id6758548199 (200). Pas de lien Play trouvé sur le site actuel ni sur notianote.fr. |
| Fuel Tracker | Site actuel + site propre fueltracker.fr | Texte du site actuel ; Fuel Tracker a son propre site | https://fueltracker.fr (200), https://app.fueltracker.fr (200), App Store id6818145924 (200, URL canonique `fuel-tracker-prix-carburant`). La page d’install cite `com.dontbyshai.fueltracker` sur Play ; cette fiche a répondu 404 (« Introuvable ») — lien Play non affiché. Confidentialité / CGU : https://fueltracker.fr/confidentialite/ et /cgu/ (200). |
| Left To Live | Site actuel | Texte du site actuel (phrase d’encouragement finale retirée) | App Store id6793693539 (200). Pas de site propre trouvé. |
| Bitixe | Site actuel | Texte du site actuel, date de sortie 8 décembre 2026 | https://bitixe.com (200), https://app.bitixe.com (200). Captures et icône reprises du site actuel. |
| Love Map | Site actuel (ex-SexMap, renommé dans le correctif du SPA) | Texte du site actuel | Pas de store. Pages légales : `legal/love-map-*.md` du dépôt archivé Shai-Company-Ltd/shaiscompany (10 août 2026). |
| Auto Tracker | Demande de Shaï (même famille que Fuel Tracker, pas encore disponible) | Phrase factuelle seulement : rapports d’historique de véhicules, bientôt disponible | autotracker.fr répond une page OVH « Site en construction » sur 51.91.236.255 (pas le VPS). auto-tracker.fr est en NXDOMAIN. Aucun lien n’est affiché. Pas d’icône officielle : monogramme typographique « AT ». |

## Produits ou rubriques non repris, et pourquoi

- **SexMap** : remplacé par Love Map sur le site actuel. Les anciennes URL `/sex-map` redirigent vers Love Map.
- **Fuel Tracker CGU / confidentialité sur ce domaine** : le produit a son propre site ; 301 vers fueltracker.fr.
- **Shai Invest** : encore présent dans le SPA (copy trading sur Bitunix) mais ce n’est pas une application avec une fiche store ou un site produit vérifiable. Non listé pour ne pas faire une promesse vague.
- **Shai Music** : retiré de la navigation du site actuel ; ce n’est pas une application.
- **Pôles Web3 / IA / Investissement** : formules marketing du SPA, sans produit listable au-delà de Bitixe et NotiaNote, déjà présentés.
- **shai.biz** : site personnel de Shaï Chomette-Dugat (développeur), pas un produit de la société.
- **Serpentix, Solar Scan** : dépôts GitHub publics (Dontbyshai), absents du site société et sans fiche store / site produit rattaché à shaicompany.com. Non listés faute de source produit sur le site ou un store.
- **Citation fondateur, « milliers d’établissements », « croissance prouvée »** : présents dans d’anciennes versions du dépôt React, pas repris (non vérifiés / ton d’esbroufe).

## Textes légaux

- Institutionnel : `site/src/pages/Legal.tsx` (Shai-Company-Ltd/Shai-company-website), fonctions `renderShaiPrivacy` / `renderShaiCGU`. Seule adaptation : « shaiscompany.com » → « shaicompany.com » dans la phrase qui décrit *ce* site vitrine.
- NotiaNote et Left To Live : mêmes fichiers, repris tels quels (y compris « Site web : shaiscompany.com » dans la politique NotiaNote).
- Love Map : markdown `legal/love-map-privacy.md` et `legal/love-map-cgu.md` (dépôt shaiscompany), y compris contact@shaiscompany.com et le lien /contact — la page `/contact` existe sur le nouveau site ; l’ancien domaine redirige déjà vers le nouveau.
