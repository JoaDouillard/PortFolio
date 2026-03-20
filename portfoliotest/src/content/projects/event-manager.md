---
title: "Event Manager Client"
titleDisplay: "Event<br>Manager"
date: "2024"
tech: ["React", "Vite.js", "Fetch API", "React Router", "ESLint"]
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
  - "React 18"
  - "Vite.js"
  - "React Router"
  - "ESLint"
  - "Fetch API"
  - "Git + GitHub"
  - "VS Code"
---

## Introduction

L'Event Manager Client est la partie frontend d'une architecture complète, travaillant de concert avec une API Symfony backend. Ce projet React, développé avec Vite.js, constitue l'interface utilisateur d'un système de gestion d'artistes et d'événements. Il représente la couche de présentation d'une application full-stack moderne et modulaire.

Cette application client s'appuie sur les données fournies par l'API Symfony pour offrir aux utilisateurs une expérience interactive et intuitive. Elle permet de naviguer, filtrer et interagir avec les artistes et les événements stockés dans la base de données backend.

En tant que couche de présentation d'une architecture microservices, ce projet démontre ma capacité à développer des interfaces modernes qui communiquent efficacement avec des API RESTful.

## Détails techniques

L'Event Manager s'articule autour de deux composants principaux :
- **Backend API (Symfony)** : Fournit les endpoints RESTful, la logique métier et la persistance des données
- **Frontend Client (React/Vite)** : Offre l'interface utilisateur et gère les interactions

### Technologies clés du frontend
- **React 18** : Bibliothèque JavaScript pour construire l'interface utilisateur
- **Vite.js** : Outil de build ultra-rapide
- **React Router** : Gestion avancée de la navigation
- **ESLint** : Analyse statique pour la qualité du code
- **Fetch API** : Communication avec l'API Symfony backend

### Organisation du code
- **Components** : Éléments d'interface réutilisables (ArtistCard, EventCard, Navbar, Footer)
- **Pages** : Vues principales (Artistes, Détails d'artiste, Événements, Détails d'événement)
- **Services** : Couche d'abstraction pour les appels à l'API Symfony

### Fonctionnalités principales
1. Navigation intuitive entre 4 pages principales
2. Listing des artistes avec filtrage dynamique par nom et tri alphabétique
3. Visualisation détaillée des artistes incluant leurs événements associés
4. Listing des événements avec filtrage par nom et options de tri par nom et date
5. Affichage des détails d'un événement incluant les participants inscrits

## Bonnes pratiques

### Architecture microservices
- **Séparation des responsabilités** : Le client React se concentre sur la présentation tandis que l'API gère la logique métier
- **Découplage** : Les deux composants peuvent évoluer indépendamment tant que le contrat d'API est respecté
- **Scalabilité** : Possibilité de faire évoluer chaque partie séparément

### Organisation du code frontend
- Architecture modulaire avec séparation claire entre composants, pages et services
- Composants réutilisables (ArtistCard, EventCard)
- Centralisation des appels API pour faciliter la maintenance

### Optimisation des performances
- Utilisation de Vite.js pour des temps de compilation réduits
- Filtrage côté client pour minimiser les appels réseau
- Utilisation judicieuse des hooks React pour éviter les rendus superflus

### Développement et maintenabilité
- Configuration ESLint pour l'homogénéité du code
- Structure de projet claire
- Gestion des appels API isolée pour s'adapter aux évolutions du backend

## Conclusion

Le projet Event Manager Client démontre ma capacité à développer la partie frontend d'une architecture complète full-stack. En créant une interface React moderne qui communique efficacement avec une API Symfony, j'ai mis en œuvre une solution complète de gestion d'artistes et d'événements.

Cette réalisation illustre ma maîtrise des architectures modernes et ma compréhension des interactions entre frontend et backend. Les défis principaux, notamment l'implémentation d'une communication fluide entre React et l'API Symfony, ont été surmontés grâce à une architecture bien pensée et une séparation claire des responsabilités.
