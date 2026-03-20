---
title: "Projet Symfony"
titleDisplay: "Symfony<br>Project"
date: "2024"
tech: ["Symfony 6", "PHP", "SQLite", "Twig", "React", "Vite.js"]
category: "web"
accent: "cyan"
thumbnail: "/images/projects/project1/VignetteP1.webp"
demoVideo: "/images/projects/project1/DemoP1.webm"
detailsMedia: "/images/projects/project1/DetailsP1.webm"
github: "https://github.com/JoaDouillard/SymfonyProject"
description: "Application fullstack de gestion d'événements musicaux combinant un backend Symfony 6 avec une API RESTful et une interface React."
order: 1
projectType: "Application web fullstack"
duration: "3 mois"
teamSize: "2 personnes (avec Alex Guigue)"
contextLabel: "BUT Informatique — Semestre 3"
context: "Dans le cadre du S3 du BUT Informatique à l'IUT Clermont Auvergne, nous avons conçu et développé une plateforme de gestion d'événements musicaux permettant aux utilisateurs de consulter, gérer et s'inscrire à des concerts. L'application combine un backend Symfony avec une API publique et une interface React séparée."
objectives:
  - "Créer une application fullstack avec authentification et gestion des rôles (admin / utilisateur)"
  - "Implémenter une API RESTful documentée via Swagger UI"
  - "Développer une interface React SPA consommant l'API"
  - "Respecter les bonnes pratiques MVC, PSR et SOLID"
missions:
  - "Conception du modèle de données (entités Doctrine : Utilisateurs, Artistes, Événements)"
  - "Développement du backend Symfony (controllers, templates Twig, sécurité JWT)"
  - "Création et documentation de l'API REST (/api/*)"
  - "Développement de l'interface React avec React Router et Fetch API"
  - "Code reviews, pair programming et intégration continue"
steps:
  - "Rédaction du cahier des charges et répartition des tâches par feature"
  - "Mise en place de l'architecture Symfony et du schéma SQLite"
  - "Développement des entités et du système d'authentification JWT"
  - "Création des routes API et documentation Swagger"
  - "Développement de l'interface React (listing, filtrage, détails)"
  - "Tests, corrections et livraison finale"
skillsTechnical:
  - "Symfony 6 — MVC, Doctrine ORM, Security"
  - "PHP 8 — PSR standards, principes SOLID"
  - "React 18 + React Router"
  - "Vite.js — tooling frontend"
  - "SQLite + relations many-to-many"
  - "API RESTful + Swagger UI"
  - "JWT — authentification stateless"
skillsTransversal:
  - "Gestion de projet (cahier des charges, rétroplanning)"
  - "Travail en équipe et pair programming"
  - "Communication technique et documentation"
  - "Résolution autonome d'obstacles techniques"
skillsHuman:
  - "Rigueur et respect des délais"
  - "Adaptabilité face aux obstacles imprévus"
  - "Partage de connaissances et bienveillance"
responsibleTech: "Utilisation de SQLite pour limiter l'empreinte serveur. Architecture modulaire permettant l'évolution sans refonte. Documentation Swagger pour la maintenabilité à long terme. Séparation backend/frontend facilitant la réutilisabilité des composants."
tools:
  - "Symfony 6"
  - "React 18 + Vite.js"
  - "Doctrine ORM"
  - "Composer + npm"
  - "Swagger UI"
  - "Git + GitHub"
  - "Bootstrap"
  - "PHPStorm / VS Code"
---

## Introduction

Dans le cadre de notre formation, mon camarade Alex Guigue et moi-même avons développé une application de gestion d'événements musicaux que nous avons appelée **Symfony**.

Le but : répondre au besoin de connexion entre organisateurs, artistes et public d'un événement musical. Ce projet fullstack combine un backend Symfony 6 avec une API RESTful mais aussi une interface graphique faite avec des Template Twig.

Dans une deuxième partie du projet nous avons créé une interface React interactive qui requête notre API nouvellement créée, nous avons nommé cette interface "Event Manager Client".

Pour créer cette Application nous avons créé une approche de travail. Elle était structurée autour du cahier des charges que nous avons établi en début de projet. Chacun prenait en charge une tâche spécifique issue de ce document et s'occupait de l'implémenter de A à Z. Cette méthode nous a permis d'avancer efficacement tout en assurant une couverture complète des fonctionnalités requises. Lorsqu'un membre rencontrait un obstacle, nous organisions des sessions de pair programming pour résoudre ensemble les problèmes techniques complexes.

## Détails techniques

Le backend du projet a été développé avec Symfony 6, utilisant Doctrine ORM pour la gestion de la base de données SQLite. Nous avons implémenté une architecture RESTful pour l'API, permettant une communication fluide entre le backend et les interfaces client. La sécurité a été gérée via le système d'authentification de Symfony avec JWT pour l'API.

Côté frontend, nous avons utilisé Twig pour le rendu des templates dans l'application principale Symfony, avec Bootstrap pour assurer un design responsive. L'interface React a été construite avec React Router pour la navigation et Axios pour les appels API. Nous avons également mis en place un système de cache pour optimiser les performances, notamment pour les requêtes fréquentes comme la liste des événements populaires.

Une difficulté technique particulière était la gestion des relations many-to-many entre les événements, les artistes et les utilisateurs, que nous avons résolue en implémentant des entités d'association avec des propriétés supplémentaires.

## Bonnes pratiques

Nous avons adopté plusieurs bonnes pratiques tout au long du développement pour assurer la qualité et la maintenabilité du code :

- **Code review** : Chaque fonctionnalité était soumise à une revue de code par l'autre membre de l'équipe avant d'être intégrée.
- **Clean code** : Application des principes SOLID et respect des standards PSR pour PHP.
- **Architecture MVC** : Stricte séparation des responsabilités suivant le pattern Modèle-Vue-Contrôleur, tant dans Symfony que dans l'interface React.
- **Gestion des dépendances** : Utilisation de Composer et npm pour gérer proprement les dépendances et leurs versions.
- **Convention de nommage** : Respect strict des conventions de nommage pour les classes, méthodes et variables, facilitant la compréhension du code.

Ces pratiques nous ont permis de maintenir un code de qualité et de faciliter la collaboration, tout en assurant une base solide pour les évolutions futures du projet.

## Conclusion

Ce projet a constitué une étape déterminante dans mon parcours de développeur web. Sur le plan technique, j'ai considérablement approfondi ma maîtrise du framework Symfony et des architectures MVC structurées. La mise en œuvre concrète de bonnes pratiques de développement, notamment les tests automatisés et l'intégration continue, a transformé ma vision du développement logiciel vers une approche plus professionnelle et industrialisée.

Au-delà des compétences techniques, cette expérience m'a permis de développer des aptitudes essentielles en gestion de projet. La répartition des tâches basée sur le cahier des charges et le respect des délais m'ont enseigné la discipline et la rigueur nécessaires dans un environnement professionnel.

Sur le plan personnel, ce projet a été une opportunité de développer ma résilience face aux obstacles et ma capacité à collaborer efficacement au sein d'une équipe. Les sessions de pair programming et les revues de code m'ont fait comprendre la valeur du partage de connaissances et de la communication claire dans un contexte de développement collaboratif.

## Structure technique (Cahier des charges)

- **Backend**: Symfony 6
- **Frontend**: React avec Vite.js
- **Base de données**: SQLite
- **Architecture**: Deux applications distinctes lancées séparément

### Fonctionnalités principales

**Partie Fullstack** : Page d'accueil publique, reste de l'application protégé par authentification. Navigation adaptative selon le profil utilisateur (admin/user).

**Partie API** : Routes accessibles via /api/*, API publique sans authentification, endpoints pour artistes et événements, documentation via Swagger UI (/api/doc).

**Partie Frontend React** : Interface de consultation des artistes et événements avec filtrage par nom et tri, pages de listing et détails.
