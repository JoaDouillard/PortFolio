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
detailsPoster: "/images/projects/project1/DetailsP1-poster.webp"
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
  - "Doctrine ORM"
  - "Composer + npm"
  - "Swagger UI"
  - "Git + GitHub"
  - "Bootstrap"
  - "PHPStorm / VS Code"
---

Ce projet Symfony m'a permis de franchir un cap majeur dans ma compréhension des architectures fullstack. C'est la première fois que j'ai eu à concevoir et implémenter une API RESTful complète, avec authentification JWT et documentation Swagger — des concepts théoriquement appréhendés en cours, mais dont la mise en œuvre concrète révèle une toute autre complexité.

La gestion des relations many-to-many entre entités Doctrine a représenté le principal défi technique : les erreurs de cascade et les problèmes de sérialisation JSON m'ont obligé à approfondir la documentation Symfony bien au-delà du cours. Cette obstination à comprendre les causes racines plutôt qu'à contourner les erreurs a été une leçon durable.

Travailler en binôme avec Alex a modifié ma façon d'aborder le code. Les sessions de pair programming m'ont appris à verbaliser mes raisonnements techniques, ce qui m'a rendu plus rigoureux dans mes choix architecturaux. Les code reviews — parfois inconfortables — ont développé ma capacité à donner et recevoir un retour constructif.

Avec le recul, j'aurais structuré les tests unitaires dès le départ plutôt qu'en fin de projet. C'est d'ailleurs ce que j'ai appliqué dans le projet QuadTree qui a suivi. Ce projet reste fondateur : c'est là que j'ai véritablement intégré ce que signifie développer une application web professionnelle.
