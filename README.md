# Portfolio — Joachim Douillard

Site statique construit avec **Astro 5** et **Tailwind CSS 4**, hébergé sur Netlify.

En ligne : <https://joachimdouillard.netlify.app>

---

## Prérequis

**Node.js 22** (ou 20.3+). Pour vérifier :

```bash
node -v
```

Si Node n'est pas installé : <https://nodejs.org> (choisir la version LTS).

---

## Lancer le site en local

### 1. Installer les dépendances — une seule fois

```bash
npm install
```

À relancer uniquement si `package.json` change.

### 2. Démarrer le serveur de développement

```bash
npm run dev
```

Puis ouvrir **<http://localhost:4321>** dans ton navigateur.

Le site se recharge tout seul à chaque modification de fichier. Pour arrêter le
serveur : `Ctrl + C` dans le terminal.

---

## Voir le rendu final (celui qui sera déployé)

Le mode développement ajoute des outils qui n'existent pas en production. Pour
juger du vrai rendu, notamment les performances et le chargement des médias :

```bash
npm run build
npm run preview
```

Ouvrir ensuite **<http://localhost:4321>**. C'est exactement ce que verront les
visiteurs.

---

## Tester l'affichage mobile

Dans le navigateur, sur `http://localhost:4321` :

1. `F12` pour ouvrir les outils de développement
2. `Ctrl + Shift + M` pour activer le mode responsive
3. Choisir un appareil dans la liste déroulante en haut (iPhone, Pixel…)

Sous 768 px de large, le site bascule automatiquement en mode mobile : les pages
défilent normalement et un menu burger remplace la navigation par points.

---

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Les textes des pages (accueil, profil, compétences, contact) | `src/data/site.ts` |
| Le contenu d'un projet | `src/content/projects/*.md` |
| Le design, les couleurs, les tailles | `src/styles/global.css` |
| La structure d'une page | `src/pages/` |
| Les images et vidéos publiées | `public/images/` |
| Le CV téléchargeable | `public/CV.pdf` |

Le dossier `media-sources/` contient les vidéos originales avant compression.
Il n'est **pas publié** : il sert d'archive pour ré-encoder si besoin.

---

## Mettre le site à jour en ligne

```bash
git add .
git commit -m "Description des changements"
git push origin main
```

Netlify détecte le push, reconstruit le site et le met en ligne automatiquement
en une à deux minutes. Aucune manipulation supplémentaire n'est nécessaire.

---

## En cas de problème

**Le port 4321 est déjà utilisé** — Astro bascule tout seul sur 4322. L'adresse
exacte est affichée dans le terminal au démarrage, il suffit de la lire.

**Une modification dans un fichier `.md` de projet n'apparaît pas** — le serveur
de développement garde parfois en cache le contenu des projets. Arrêter avec
`Ctrl + C` et relancer `npm run dev`.

**Une erreur au démarrage après avoir récupéré des changements** — les
dépendances ont probablement changé :

```bash
npm install
```

---

## Commandes disponibles

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement, rechargement automatique |
| `npm run build` | Génère le site final dans `dist/` |
| `npm run preview` | Affiche le site final généré |
