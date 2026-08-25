---
title: "QuadTree"
titleDisplay: "Quad<br>Tree"
date: "2025"
tech: ["C++", "Qt"]
category: "software"
accent: "purple"
github: "https://github.com/JoaDouillard/QuadTree"
description: "Structure de données spatiale QuadTree optimisée en C++ moderne avec application de simulation de particules Qt."
order: 2
projectType: "Librairie logicielle C++"
duration: "2 mois"
teamSize: "2 personnes (avec Mathieu Dumas)"
contextLabel: "BUT Informatique — Semestre 3"
context: "Dans le cours 'Qualité de développement' C++ du S3, implémentation d'une structure de données QuadTree avec application stricte du TDD (Test-Driven Development) et visualisation via une application Qt. Le projet visait à optimiser les recherches spatiales 2D."
objectives:
  - "Implémenter un template C++ TQuadTree respectant les spécifications du cahier des charges"
  - "Atteindre une couverture de tests unitaires supérieure à 90% (TDD)"
  - "Optimiser les performances (complexité O(log n) pour les requêtes spatiales)"
  - "Créer une application Qt de visualisation des gains de performance"
missions:
  - "Conception de l'architecture template C++20 avec contraintes de types"
  - "Implémentation du partitionnement spatial récursif en quadrants"
  - "Développement des itérateurs STL-compatibles (findInscribed, findColliding)"
  - "Rédaction de la suite de tests unitaires complète"
  - "Développement de l'application de simulation de particules (Qt)"
steps:
  - "Analyse des spécifications et rédaction des premiers tests unitaires (TDD)"
  - "Implémentation de la structure de base (nœuds, limites spatiales SLimits)"
  - "Développement des algorithmes de requêtage spatial"
  - "Optimisation mémoire (smart pointers, move semantics, lazy initialization)"
  - "Création de l'application Qt de visualisation"
  - "Validation avec les static analyzers (Clang-Tidy, CppCheck)"
skillsTechnical:
  - "C++17/20 — templates, concepts, smart pointers"
  - "Qt 6 — interface graphique de visualisation"
  - "Google Test — suite de tests unitaires"
  - "CMake — système de build"
  - "Clang-Tidy + CppCheck — analyse statique"
  - "Design pattern Composite — architecture hiérarchique"
skillsTransversal:
  - "TDD (Test-Driven Development) — approche rigoureuse"
  - "Stratégie de branching Git (feature branches)"
  - "Code reviews systématiques avant chaque merge"
  - "Documentation technique (Doxygen)"
skillsHuman:
  - "Rigueur algorithmique et souci d'optimisation"
  - "Curiosité technique et goût du défi"
  - "Persévérance face à la complexité"
responsibleTech: "Architecture économe en mémoire grâce aux smart pointers et à la lazy initialization des quadrants. Élimination des fuites mémoire et réduction de l'empreinte CPU via l'élagage des branches non pertinentes lors des requêtes."
tools:
  - "Visual Studio"
  - "Qt Creator"
  - "CMake"
  - "Google Test"
  - "Clang-Tidy"
  - "CppCheck"
  - "Git + GitHub"
  - "Doxygen"
thumbnail: "/images/projects/project2/VignetteP2.webp"
demoVideo: "/images/projects/project2/DemoP2.webm"
cardVideo: true
detailsMedia: "/images/projects/project2/DetailsP2.svg"
---

Le projet QuadTree a été une immersion intense dans la programmation C++ moderne, loin des exercices académiques habituels. Implémenter une structure de données réelle avec des contraintes de performance mesurables m'a confronté à la rigueur qu'exige le bas niveau.

La principale difficulté a été la gestion des templates C++20 avec des concepts personnalisés : la compilation devient un véritable débogage à part entière, et les messages d'erreur du compilateur nécessitent une lecture attentive. J'ai dû refactoriser entièrement la hiérarchie de nœuds à mi-parcours pour respecter les contraintes de move semantics — une décision coûteuse à court terme mais indispensable pour la qualité finale.

L'approche TDD a transformé ma façon de coder. Écrire les tests avant l'implémentation force à réfléchir à l'interface publique avant les détails internes — une discipline que j'ai depuis appliquée à d'autres projets. La couverture de tests supérieure à 90% n'était pas qu'un objectif chiffré : elle a été plusieurs fois le filet de sécurité qui a détecté des régressions lors des optimisations.

Ce projet m'a également appris l'humilité technique : certaines optimisations que je pensais évidentes se sont révélées contre-productives selon le profiler. La donnée mesurée prime toujours sur l'intuition. Si ce projet était à refaire, je commencerais par profiler avant d'optimiser.
