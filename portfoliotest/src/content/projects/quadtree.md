---
title: "QuadTree"
titleDisplay: "Quad<br>Tree"
date: "2025"
tech: ["C++", "Visual Studio", "Qt", "TDD"]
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
  - "Qt 6 + Qt Creator"
  - "CMake"
  - "Google Test"
  - "Clang-Tidy"
  - "CppCheck"
  - "Git + GitHub"
  - "Doxygen"
demoVideo: "/images/projects/project2/DemoP2.webm"
detailsMedia: "/images/projects/project2/DetailsP2.svg"
---

## Introduction

Dans le cadre de notre cours "Qualité de développement" centré sur le C++, mon collègue Mathieu Dumas et moi-même nous avons développé une structure de données QuadTree. Ce projet s'inscrivait dans une démarche pédagogique visant à nous familiariser avec les bonnes pratiques de développement et l'optimisation des performances.

Le QuadTree est une structure de données spatiale qui partitionne récursivement l'espace 2D en quatre quadrants. Cette structure est particulièrement adaptée pour des applications nécessitant des requêtes spatiales rapides comme la détection de collisions, le rendu graphique sélectif, ou les systèmes d'information géographique.

Notre mission consistait à implémenter un template C++ TQuadTree respectant scrupuleusement les spécifications d'interface fournies dans le cahier des charges, tout en optimisant les performances tant en termes de vitesse d'exécution que de consommation mémoire.

Le projet était structuré en deux parties :
- **La bibliothèque QuadTree** : Un module C++ fournissant l'implémentation TQuadTree avec des tests unitaires extensifs
- **L'application Particules** : Une démonstration visuelle utilisant Qt pour mettre en évidence les gains de performance

## Détails techniques

Notre implémentation du QuadTree est basée sur un template C++ qui utilise les concepts C++20 pour garantir la type-safety des objets spatiaux manipulés.

La structure de données divise récursivement l'espace en quatre quadrants égaux, permettant des recherches spatiales rapides avec une complexité logarithmique O(log n) plutôt que linéaire O(n). Chaque nœud gère ses limites spatiales via la structure SLimits et utilise des smart pointers pour une gestion mémoire optimisée.

Les deux fonctionnalités principales de requêtage spatial sont :
- **findInscribed** : Retourne les éléments entièrement contenus dans une zone
- **findColliding** : Retourne les éléments qui intersectent une zone

Pour faciliter l'intégration avec la STL, nous avons implémenté des itérateurs compatibles (std::input_iterator) offrant trois modes d'accès : tous les éléments, éléments en collision, ou éléments inscrits dans une zone donnée.

Les tests de performance ont démontré que notre solution peut gérer efficacement des dizaines de milliers de rectangles avec des temps de réponse de l'ordre de quelques millisecondes.

## Bonnes pratiques

### Architecture et design
- Utilisation du *design pattern Composite* pour la structure hiérarchique des nœuds
- Séparation claire des responsabilités avec une conception modulaire
- Application du principe RAII pour la gestion des ressources
- Interface minimaliste mais complète, suivant le principe "easy to use, hard to misuse"

### Qualité du code
- Utilisation systématique de concepts C++20 pour garantir la validité des types
- Documentation exhaustive avec Doxygen
- Construction d'une suite de tests unitaires complète avec couverture > 90%
- Vérification continue via static analyzers (Clang-Tidy, CppCheck) et Sanitizers

### Optimisations
- Utilisation de smart pointers (std::unique_ptr) pour éviter les fuites mémoire
- Implémentation de move semantics pour minimiser les copies d'objets volumineux
- Lazy initialization des quadrants enfants pour réduire l'empreinte mémoire
- Élagage efficace des branches non pertinentes durant les requêtes spatiales

### Collaboration
- Développement piloté par les tests (TDD)
- Utilisation de Git avec une stratégie de branching claire (feature branches)
- Code reviews systématiques avant chaque merge

## Conclusion

Ce projet a constitué une expérience d'apprentissage qui nous a permis de mettre en pratique des concepts de programmation C++ tout en résolvant un problème concret d'optimisation spatiale.

Nous avons découvert un moyen d'optimiser notre code, particulièrement efficace pour la recherche d'objets 2D sur une map. D'un point de vue pédagogique, ce projet nous a forcés à réfléchir sur comment bien utiliser la mémoire et le processeur de nos ordinateurs.

Si nous devions poursuivre ce travail, nous explorerions l'extension de notre structure vers un Octree (3D).
