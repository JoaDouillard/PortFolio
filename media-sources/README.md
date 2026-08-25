# media-sources

Vidéos **originales** telles que publiées sur GitHub avant le ré-encodage,
récupérées depuis `origin/main` pour les garder sous la main.

| Fichier | Poids | Résolution | Débit d'origine |
|---|---:|---|---:|
| `DemoP1.webm` | 7,20 Mo | 1920×1080 | 1,24 Mbps |
| `DetailsP1.webm` | 1,33 Mo | 1280×720 | 0,41 Mbps |
| `DemoP2.webm` | 51,56 Mo | 1280×720 | 8,45 Mbps |
| `DemoP3.webm` | 45,15 Mo | 1280×720 | 7,43 Mbps |

> **Ce dossier n'est pas publié.** Il est hors de `public/`, donc Astro ne le copie
> pas dans `dist/` et il n'est jamais servi aux visiteurs. Il sert uniquement
> d'archive pour ré-encoder autrement si la qualité actuelle ne convient pas.

Les versions réellement servies par le site sont dans
`public/images/projects/projectN/`.

## Ré-encoder depuis ces sources

```bash
ffmpeg -i media-sources/DemoP2.webm \
  -c:v libvpx-vp9 -crf 30 -b:v 2500k -maxrate 3500k -bufsize 7000k \
  -row-mt 1 -cpu-used 2 -pix_fmt yuv420p -vf "scale=1280:-2" \
  -c:a libopus -b:a 96k \
  public/images/projects/project2/DemoP2.webm
```

Baisser `-crf` et monter `-b:v` augmente la qualité et le poids.
Réglage actuellement en place : `-crf 38 -b:v 900k -maxrate 1400k`, 24 img/s.
