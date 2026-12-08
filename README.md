# TP3 – Visualisation de données spatiales avec D3.js

**Visualisation interactive de données** · Master 2 · Université Lyon 1 · 2026–2027

Binôme : Leticia GHILAS · Esra COLMEK

##  Voir la visualisation

 **https://leticia-fhgf.github.io/tp3-geo/**

## Description

Carte choroplèthe interactive des tonnages de **DEEE** (déchets d'équipements électriques et électroniques) collectés en déchèterie, par département de France métropolitaine, de 2009 à 2021.

- **Slider** pour naviguer entre les années (2009, 2011, …, 2021)
- **Tooltip** au survol : nom du département et tonnage
- **Transition** animée lors du changement d'année

## Données

- **Tonnages** : ADEME, *SINOE® – Tonnage déchèteries par type de déchet et département* (data.gouv.fr)
- **Fond de carte** : [france-geojson](https://github.com/gregoiredavid/france-geojson) – `departements-version-simplifiee.geojson`

## Choix techniques

- **Projection** : `d3.geoConicConformal()` (Lambert), centrée sur la France métropolitaine
- **Jointure** : code département du CSV (`C_DEPT`) ↔ `properties.code` du GeoJSON
- **Typage** : les tonnages utilisent une virgule décimale (`"4182,63"`), convertis avec `replace(",", ".")` puis `parseFloat`
- **Échelle** : `d3.scaleQuantize` sur 7 nuances de vert, domaine calculé avec `d3.extent()` sur **toutes les années**, pour que les couleurs soient comparables d'une année à l'autre
- **Mise à jour** : fonction `drawMap(annee)` qui ne recalcule que les couleurs, sans redessiner les contours

## Lancer en local

```bash
git clone git@github.com:leticia-fhgf/tp3-geo.git
cd tp3-geo
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 (un serveur local est nécessaire pour que `d3.csv` et `d3.json` puissent lire les fichiers).

## Structure

```
tp3-geo/
├── index.html                                # page, slider, style du tooltip
├── script.js                                 # code D3 (questions 1 à 8)
├── dechets.csv                               # données ADEME
└── departements-version-simplifiee.geojson   # fond de carte
```