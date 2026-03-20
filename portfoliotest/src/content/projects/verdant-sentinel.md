---
title: "The Verdant Sentinel"
titleDisplay: "Verdant<br>Sentinel"
date: "2025"
tech: ["Unity", "C#", "Blender", "3DS Max", "Jira", "GitHub"]
category: "game"
accent: "pink"
thumbnail: "/images/projects/project3/VignetteP3.webp"
github: "https://drive.google.com/file/d/1oqaX_V7OgIHJ3jqKby8K9ECvfV17MzMz/view?usp=sharing"
description: "Jeu d'action-aventure en solo développé en équipe de 6 avec Unity, dans un univers forestier mystique en low poly."
order: 3
projectType: "Jeu vidéo Unity"
duration: "4 mois"
teamSize: "6 personnes"
contextLabel: "BUT Informatique — Semestre 4"
context: "Projet long du S4 du BUT Informatique — développement d'un jeu d'action-aventure low poly en équipe de 6, avec pipeline 3D complet (Blender + 3DS Max), gestion Agile (Jira) et code review GitHub. Joachim était modéliseur 3D et référent inclusivité & écologie."
objectives:
  - "Livrer un jeu jouable avec gameplay complet (exploration, combat, crafting)"
  - "Créer un environnement 3D cohérent en style low poly coloré"
  - "Appliquer une gestion de projet Agile (sprints hebdomadaires, Jira)"
  - "Intégrer des options d'accessibilité (daltonisme, sous-titres, remapping)"
missions:
  - "Modélisation 3D des environnements forestiers (Blender + 3DS Max)"
  - "Optimisation des assets (LOD, atlas de textures, compression)"
  - "Référent inclusivité : options d'accessibilité (couleurs, sous-titres)"
  - "Référent écologie : optimisation énergétique et réduction des calculs"
  - "Participation aux sprints Agile et reviews de code GitHub"
steps:
  - "Conception du Game Design Document et répartition des rôles"
  - "Mise en place de l'architecture Unity et du pipeline 3D"
  - "Modélisation et intégration des environnements low poly"
  - "Développement des systèmes de gameplay (combat, crafting, cycle jour/nuit)"
  - "Implémentation de l'IA ennemis et du système de sauvegarde"
  - "Tests, optimisations et livraison finale"
skillsTechnical:
  - "Unity 2022 — architecture modulaire, pooling d'objets"
  - "C# — scripting gameplay, IA, systèmes"
  - "Blender + 3DS Max — modélisation low poly"
  - "Gestion LOD — optimisation selon distance"
  - "Système de pathfinding ennemi"
  - "Gestion de sauvegarde Unity"
skillsTransversal:
  - "Gestion de projet Agile (Jira, sprints hebdomadaires)"
  - "Travail en équipe pluridisciplinaire (dev + artistes 3D)"
  - "Code reviews systématiques via GitHub"
  - "Coordination entre programmation et modélisation"
skillsHuman:
  - "Leadership créatif et sens artistique"
  - "Empathie et sens de l'inclusivité"
  - "Responsabilité environnementale (référent écologie)"
  - "Travail collaboratif dans une équipe de taille réelle"
responsibleTech: "Optimisation énergétique via la limitation des calculs de physique aux zones visibles. Réduction de la complexité des algorithmes de pathfinding. Assets compressés et LOD dynamique pour minimiser l'empreinte mémoire. Options d'accessibilité daltonisme intégrées dès la conception."
tools:
  - "Unity 2022"
  - "Blender"
  - "3DS Max"
  - "Jira"
  - "GitHub Actions"
  - "VS Code"
  - "Git + GitHub"
---

## Introduction

The Verdant Sentinel est un jeu d'action-aventure en solo dans un univers forestier mystique, développé en équipe de six personnes. Dans ce jeu à l'esthétique low poly colorée, le joueur incarne le dernier survivant d'une tribu massacrée qui dispose d'une heure pour s'équiper et affronter l'entité censée protéger son village. Cette dernière a disparu lorsque le village en avait le plus besoin — la créature a abandonné son rôle lorsque le village a été attaqué par des colonialistes.

### Équipe du projet

| Nom | Rôle | Référent |
|-----|------|----------|
| Corentin Detournay | Programmation | Code |
| Joachim Douillard | Modéliseur 3D | Inclusivité + écologie |
| Christophe Bolon | Programmation | Code |
| Mathis Ciochetto | Modéliseur 3D | Inclusivité + écologie |
| Virgile Marion | 3D & Game Design | Game design + histoire |
| Enzo Bordet | Programmation | Tests |

Le projet est développé dans un environnement Unity, avec une répartition flexible des tâches entre programmation et modélisation 3D. Le gameplay est centré sur l'exploration, la récolte de ressources et un système de combat dynamique.

## Détails techniques

Développé avec Unity, The Verdant Sentinel intègre plusieurs systèmes techniques sophistiqués. Le cœur du gameplay repose sur un système de combat dynamique avec diverses armes, un mécanisme de récolte de ressources, et un système de crafting permettant de créer des objets essentiels.

Le jeu inclut une gestion du temps simulant trois jours dans l'univers du jeu, avec un cycle jour/nuit influençant l'environnement et certaines mécaniques.

L'environnement forestier a été modélisé en style low poly coloré à l'aide de Blender et 3DS Max, optimisé pour maintenir de bonnes performances tout en préservant une esthétique attrayante.

Un système d'IA contrôle les ennemis et l'entité finale avec des patterns d'attaques et comportements variés. Le projet intègre également une gestion de sauvegarde permettant aux joueurs de conserver leur progression entre les sessions.

## Bonnes pratiques

### Code
- Architecture modulaire avec des systèmes de scripts découplés
- Optimisation pour minimiser les calculs inutiles, réduisant la consommation CPU et mémoire
- Système de pooling d'objets pour éviter les instantiations/destructions répétitives

### Graphique
- Assets low poly avec équilibre optimal entre qualité visuelle et légèreté
- Textures compressées et atlas pour réduire l'empreinte mémoire
- Niveau de détail (LOD) dynamique adaptant la complexité des modèles selon la distance

### Accessibilité
- Options de configuration des couleurs pour les personnes daltoniennes
- Système de sous-titres complet
- Contrôles entièrement remappables
- Assistance de visée optionnelle

### Processus de développement
- Pratiques agiles avec des sprints hebdomadaires
- Revue de code systématique via GitHub
- Tests automatisés pour les fonctionnalités critiques

### Optimisation énergétique
- Limitation des calculs de physique aux zones visibles
- Réduction de la complexité des algorithmes de pathfinding

## Conclusion

Ce projet collaboratif m'a permis d'approfondir mes compétences en développement de jeux vidéo avec Unity et en modélisation 3D, tout en travaillant efficacement au sein d'une équipe aux rôles bien définis. Ce projet a été professionnalisant de par les exigences de notre cahier des charges mais aussi de par l'exercice de collaboration que nous avons dû mettre en place pour mener le projet jusqu'à son terme.

Travailler avec des coéquipiers talentueux a été une expérience très enrichissante :
- **Corentin Detournay** — Sa maîtrise du code et son leadership technique ont assuré la solidité de notre base
- **Christophe Bolon** — Ses compétences en programmation ont été cruciales pour l'implémentation des systèmes complexes
- **Mathis Ciochetto** — Ses contributions artistiques et sa sensibilité écologique ont façonné l'esthétique du jeu
- **Virgile Marion** — Sa vision créative du game design a donné vie et profondeur à l'univers du jeu
- **Enzo Bordet** — Son expertise en tests a assuré une expérience de jeu fluide et sans bugs
