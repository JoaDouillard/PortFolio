# CLAUDE.md — Portfolio Joachim Douillard

## Contexte du projet

Portfolio personnel pour Joachim Douillard, etudiant en BUT3 Informatique a l'IUT Clermont Auvergne.
Le site repond aux **consignes BUT3** (PDF de reference : `Consignes Portfolio - 2025.pdf`) :
- Presentation de l'etudiant + PPP (Projet Professionnel Personnel)
- 4+ projets detailles (contexte, objectifs, missions, etapes, competences, outils, numerique responsable)
- Chaque projet : 4+ illustrations, lien GitHub, conclusion reflexive
- CV (consultation en ligne + telechargement PDF)
- Contact + liens externes (LinkedIn, GitHub)
- Design responsive

Le portfolio a ete **reconstruit depuis zero** a partir d'un ancien site Express.js + Vanilla HTML/CSS/JS.
L'identite visuelle est un theme sombre terminal/dev avec accents colores (cyan, purple, pink, orange).

---

## Stack technique

| Outil | Version | Role |
|-------|---------|------|
| Astro | 5.x | Framework SSG (Static Site Generator) |
| Tailwind CSS | 4.x (v4 avec `@theme`) | Utilitaires CSS + design tokens |
| Sharp | 0.34.x | Optimisation images |
| @astrojs/sitemap | 3.x | Generation sitemap XML |
| Netlify | — | Hebergement statique + CDN |
| Formspree | — | Backend formulaire contact |

**Git initialise**, branche principale `main`. Travaux en cours sur la branche `amelioration-lisibilite-medias`.

---

## Architecture du projet

```
portfolio/
├── astro.config.mjs          # Config Astro : static output, Tailwind v4, sitemap, sharp
├── netlify.toml               # Config deploy Netlify (build, headers cache/securite)
├── package.json               # Deps : astro, tailwindcss, @tailwindcss/vite, sharp, sitemap
├── public/                    # Assets statiques (images, favicon, CV.pdf, robots.txt)
│   ├── images/
│   │   ├── about/me.jpeg
│   │   ├── projects/project1-4/  # Thumbnails, demos, details par projet
│   │   └── favicon/
│   └── CV.pdf
├── src/
│   ├── content.config.ts      # Schema Zod pour la collection "projects"
│   ├── content/projects/      # 4 fichiers .md (contenu editable des projets)
│   │   ├── symfony.md
│   │   ├── quadtree.md
│   │   ├── verdant-sentinel.md
│   │   └── event-manager.md
│   ├── data/
│   │   └── site.ts            # TOUT le texte de la page index (editable)
│   ├── layouts/
│   │   ├── Layout.astro       # Shell HTML de base (head, fonts, nav dots, scripts)
│   │   └── ProjectLayout.astro # Template UNIQUE pour toutes les pages projet
│   ├── pages/             # markup en ligne, pas de composants partages
│   │   ├── index.astro    /  about.astro  /  skills.astro  /  contact.astro
│   │   ├── 404.astro
│   │   └── projects/
│   │       ├── index.astro
│   │       └── [...slug].astro
│   ├── scripts/
│   │   ├── navigation.ts      # Nav dots + clavier (ArrowUp/Down, PageUp/Down)
│   │   └── reveal.ts          # Scroll reveal (IntersectionObserver)
│   └── styles/
│       └── global.css         # Design system complet (tokens @theme, slides, glass, animations)
└── dist/                      # BUILD GENERE (ne jamais editer) — regenere par npm run build
```

---

## Design system

### Navigation

**Grand ecran (> 768px)** — une page = un ecran fige :
- **Multi-pages** : 5 pages plein ecran (/, /about, /projects, /skills, /contact) enchainees par View Transitions Astro
- `#page-main` est en `position: fixed`, le document ne defile pas
- **Nav dots** fixes a droite avec labels au hover, fleches, compteur, barre de progression
- **Molette, clavier (ArrowUp/Down, PageUp/Down) et glissement** changent de page
- Exception : si une section deborde et est scrollable, la molette la fait defiler
  avant de changer de page (`peutDefiler()` dans `Layout.astro`)

**Mobile (<= 768px)** — la page redevient un document classique :
- `#page-main` repasse en `position: static`, `.slide-inner` en hauteur automatique,
  le body defile normalement
- La navigation par molette, clavier et glissement est **neutralisee** (`estMobile()`)
- Les points, fleches, compteur et liens d'entete sont masques au profit d'un
  **menu burger** plein ecran (`#burger` + `#mnav`)
- Le menu se ferme par Escape, par clic sur un lien, et verrouille le defilement
  derriere lui
- L'entete recoit un fond, le contenu passant desormais dessous

> Pourquoi : en mode fige, le contenu debordait sur 4 pages sur 5 (jusqu'a +481px
> sur /projects) et le moindre glissement changeait de page — ce contenu etait donc
> totalement inatteignable au doigt.

**Pages projet** : elles defilent nativement a toutes les tailles. Animation
"lift-up" a l'entree, boutons flottants sticky (retour + GitHub).

### Palette (definie dans `global.css` via `@theme`)
| Token | Valeur | Usage |
|-------|--------|-------|
| `bg-primary` | `#12101f` | Fond principal |
| `bg-surface` | `#1c1930` | Cards, surfaces |
| `bg-elevated` | `#272242` | Elements sureleves |
| `accent-cyan` | `#00ffcc` | CTA primaires, highlights |
| `accent-purple` | `#a855f7` | Elements secondaires |
| `accent-orange` | `#f59e0b` | Avertissements, categorie outils |
| `accent-pink` | `#ec4899` | Decoratifs, contact |
| `text-primary` | `#e2e8f0` | Texte principal |
| `text-secondary` | `#94a3b8` | Texte secondaire |
| `text-muted` | `#8b93a7` | Texte discret (remonte pour passer WCAG AA) |

### Typographie (Google Fonts)
- **Headings** : Space Grotesk (font-heading)
- **Body** : Inter (font-sans)
- **Code/mono** : JetBrains Mono (font-mono)

### Elements visuels
- Glassmorphism : `.glass` (backdrop-blur 16px)
- Gradient borders : `.gradient-border` (cyan → purple → pink)
- Dot grid background : `.dot-grid-bg` (points subtils fixes)
- Terminal UI : `.terminal-dots` (3 dots rouge/jaune/vert)
- Scroll reveal : `.reveal`, `.reveal-left`, `.stagger-children`
- Animations : blink, pulse-glow, fade-in-up, slide-in-left/right
- `prefers-reduced-motion` : desactive toutes les animations

---

## Comment editer le contenu

### Texte de la page index
Editer **`src/data/site.ts`** — contient toutes les donnees :
- `hero` : nom, roles, CTA
- `about` : photo, bio, PPP, timeline
- `skills` : categories de competences, numerique responsable
- `contact` : heading, description, email, formAction
- `socials` : liens GitHub/LinkedIn
- `slides` : definition des sections de navigation

### Contenu des projets
Editer les fichiers **`src/content/projects/*.md`** — chaque fichier contient :

**Frontmatter YAML** (valide par le schema Zod dans `content.config.ts`) :
```yaml
title: "Nom du projet"
titleDisplay: "Nom<br>du Projet"     # optionnel, avec HTML
date: "2024"
tech: ["Tech1", "Tech2"]
category: "web"                       # web | software | game | other
accent: "cyan"                        # cyan | purple | pink | orange
thumbnail: "/images/projects/..."     # optionnel
demoVideo: "/images/projects/..."     # optionnel
detailsMedia: "/images/projects/..."  # optionnel
github: "https://github.com/..."
description: "Description courte"
order: 1                              # ordre d'affichage sur l'index
projectType: "Application web"        # optionnel
duration: "3 mois"                    # optionnel
teamSize: "2 personnes"              # optionnel
contextLabel: "BUT Info — S3"        # optionnel
context: "Texte de contexte..."       # optionnel
objectives: [...]                     # optionnel
missions: [...]                       # optionnel
steps: [...]                          # optionnel
skillsTechnical: [...]                # optionnel
skillsTransversal: [...]              # optionnel
skillsHuman: [...]                    # optionnel
responsibleTech: "Texte..."           # optionnel — numerique responsable
tools: ["Git", "VS Code"]            # optionnel
```

**Corps Markdown** : contenu libre affiche dans la section prose (apres les sections structurees).

### Ajouter un nouveau projet
1. Creer un fichier `src/content/projects/nom-du-projet.md` avec le frontmatter ci-dessus
2. Ajouter les images dans `public/images/projects/`
3. `npm run build` — la page est automatiquement generee

---

## Commandes

```bash
npm run dev      # Serveur de dev (localhost:4321)
npm run build    # Build de production → dist/
npm run preview  # Preview du build local
```

Le build genere actuellement **10 pages** :
- `/index.html` (page index, 5 slides)
- `/projects/symfony/index.html`
- `/projects/quadtree/index.html`
- `/projects/verdant-sentinel/index.html`
- `/projects/event-manager/index.html`

---

## Composants Astro — Reference rapide

### Layouts
| Composant | Role | Props principales |
|-----------|------|-------------------|
| `Layout.astro` | Shell HTML (head, body, nav dots, scripts) | `title`, `description`, `showNav`, `slides` |
| `ProjectLayout.astro` | Template page projet (header fixe, hero, grille contenu, sidebar) | Toutes les props du frontmatter .md |

> **Note** : il n'y a plus de dossier `src/components/`. Les 14 composants (5 slides,
> 8 composants UI, Icon.astro) etaient orphelins — aucune page ne les importait — et ont
> ete supprimes. Chaque page porte son propre markup.

---

## Regles importantes

- **Ne JAMAIS modifier `dist/`** — c'est le build genere automatiquement
- **Ne pas modifier le visuel** sans demande explicite de l'utilisateur
- **Ne pas modifier le contenu textuel** sans demande explicite
- **Ne pas initialiser git** — l'utilisateur n'a pas encore demande de le faire
- **Proposer les solutions avant d'implementer** quand il s'agit de changements structurels
- Le site est en **francais** (lang="fr")
- Les accents/caracteres speciaux dans le code utilisent des formes sans accents (ex: "Duree" au lieu de "Duree") dans certains endroits legacy — ne pas "corriger" sauf demande

---

## Etat d'avancement

### Termine
- [x] Setup projet Astro 5 + Tailwind v4 + sitemap + sharp
- [x] Design system complet (global.css avec @theme tokens)
- [x] Configuration Netlify (netlify.toml)
- [x] Layout de base (Layout.astro) avec nav dots et scripts externes
- [x] Schema Zod pour les projets (content.config.ts)
- [x] 4 projets migres en Markdown avec frontmatter complet
- [x] Page index single-page avec 5 slides scroll-snap
- [x] Template unique pour les pages projet (ProjectLayout.astro)
- [x] Systeme d'icones (Icon.astro)
- [x] Donnees externalisees (site.ts pour l'index, .md pour les projets)
- [x] JavaScript externalise (navigation.ts, reveal.ts)
- [x] 8 composants UI reutilisables
- [x] 5 composants slides
- [x] Build de production reussi (5 pages, 0 erreur)
- [x] Nettoyage des anciens composants obsoletes

### A faire (non demande encore)
- [ ] Initialisation git + premier commit
- [ ] Deploy Netlify
- [ ] View Transitions Astro
- [ ] Optimisation images (WebP, lazy loading)
- [ ] Audit Lighthouse (performance, accessibilite, SEO)
- [ ] Tests responsive (360px, 768px, 1280px)
- [ ] Page CV dediee (ou section)
- [ ] Eventuels ajustements visuels demandes par l'utilisateur

---

## Reference : ancien portfolio

L'ancien portfolio (Express.js) se trouvait dans :
```
/mnt/c/Users/THE/Downloads/PORTFOLIO/PortFolio_old/
```
Les contenus des projets ont ete migres depuis `public/JS/projectdetail.js`.
Les assets (images, videos) ont ete copies dans `public/images/`.

---

## Inspiration design

Le design s'inspire d'un Figma de reference fourni par l'utilisateur.
L'identite visuelle conserve les elements signature de l'ancien portfolio :
- Le trailing underscore `Joachim_Douillard_`
- Le prefixe `> role_name` pour les roles
- Le `find me in:` du footer
- La privacy policy en style code (contact)
- L'indicateur de statut avec pulse vert
