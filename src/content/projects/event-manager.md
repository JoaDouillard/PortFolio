---
title: "Event Manager Client"
titleDisplay: "Event<br>Manager"
date: "2024"
tech: ["React 18", "Vite.js", "React Router", "Fetch API"]
category: "web"
accent: "orange"
thumbnail: "/images/projects/project4/VignetteP4.webp"
github: "https://github.com/GUIGUEAxel/React-SymfonyProject"
description: "Interface React moderne consommant une API Symfony pour la gestion d'artistes et d'événements musicaux."
order: 4
projectType: "Frontend React (SPA)"
duration: "1 mois"
teamSize: "2 personnes (avec Alex Guigue)"
contextLabel: "BUT Informatique — Semestre 3"
context: "Interface React développée en parallèle du projet Symfony pour consommer son API REST. SPA moderne avec filtrage dynamique, navigation React Router et architecture microservices — backend et frontend pouvant évoluer indépendamment."
objectives:
  - "Créer une SPA React consommant l'API Symfony via Fetch API"
  - "Implémenter le filtrage et tri dynamique des artistes et événements"
  - "Assurer une architecture découplée (frontend indépendant du backend)"
  - "Respecter la qualité du code (ESLint, composants réutilisables)"
missions:
  - "Mise en place du projet React + Vite.js"
  - "Développement des composants réutilisables (ArtistCard, EventCard, Navbar)"
  - "Création des pages principales (listing, détails artiste, listing événements)"
  - "Implémentation du filtrage dynamique et du tri alphabétique / par date"
  - "Intégration avec l'API Symfony via une couche de services Fetch"
steps:
  - "Initialisation du projet Vite.js + configuration ESLint"
  - "Définition de l'architecture (components, pages, services)"
  - "Développement des composants de base et de la navigation"
  - "Connexion à l'API Symfony — endpoints artistes et événements"
  - "Implémentation des filtres et tris côté client"
  - "Tests et ajustements UI finaux"
skillsTechnical:
  - "React 18 — hooks, composants fonctionnels"
  - "Vite.js — build ultra-rapide"
  - "React Router — navigation SPA"
  - "Fetch API — communication REST"
  - "ESLint — qualité et homogénéité du code"
  - "Architecture microservices — séparation frontend/backend"
skillsTransversal:
  - "Coordination avec le développement backend parallèle"
  - "Respect du contrat d'API (découplage)"
  - "Communication technique en binôme"
skillsHuman:
  - "Organisation et autonomie dans la répartition des tâches"
  - "Rigueur dans le respect des conventions de code"
responsibleTech: "Filtrage côté client pour minimiser les appels réseau. Composants réutilisables réduisant la duplication de code. Architecture découplée permettant de remplacer le backend sans refaire le frontend."
tools:
  - "ESLint"
  - "Git + GitHub"
  - "VS Code"
---

L'Event Manager Client m'a permis d'expérimenter pour la première fois une séparation stricte frontend/backend dans un projet réel. Développé en parallèle du backend Symfony avec Alex, nous avons dû définir un contrat d'API commun dès le départ — un exercice de communication technique que je n'avais jamais pratiqué à cette échelle.

La principale difficulté a été la gestion de la désynchronisation entre les deux équipes : quand le backend modifiait un endpoint, le frontend cassait silencieusement. Cela nous a conduits à adopter la documentation Swagger comme référence unique — une leçon concrète sur l'importance d'un contrat d'API formalisé.

Avec le recul, ce projet m'a moins appris React (dont j'avais déjà les bases) qu'il m'a appris à travailler avec une API externe non maîtrisée, à gérer les états de chargement et d'erreur de façon robuste, et à ne pas supposer que le backend sera toujours cohérent.

Ce projet, couplé au backend Symfony, représente pour moi la validation de ma capacité à contribuer à une architecture fullstack complète. La complémentarité entre les deux parties — et les frictions que leur coordination a générées — a rendu cet apprentissage bien plus profond qu'un projet monolithique l'aurait permis.
