// ============================================
// SITE DATA — Edit this file to change all text content
// ============================================

export const hero = {
  name: "Joachim",
  surname: "Douillard",
  status: "Disponible pour alternance",
  roles: [
    { label: "developpeur_web", accent: "cyan" },
    { label: "developpeur_logiciel", accent: "purple" },
    { label: "technicien_informatique", accent: "pink" },
  ],
  cta: {
    primary: { label: "Voir mes projets", href: "#projects" },
    secondary: { label: "Telecharger CV", href: "/CV.pdf" },
  },
};

export const about = {
  photo: "/images/about/me.jpeg",
  fullName: "Joachim Douillard",
  info: {
    localisation: "Clermont-Ferrand",
    formation: "BUT Informatique (3e annee)",
    statut: "Recherche alternance",
  },
  bio: [
    "Actuellement en 3e annee de BUT Informatique a l'IUT Clermont Auvergne, je suis passionne par le developpement web et logiciel. Mon parcours m'a permis de travailler sur des projets varies allant du fullstack web au jeu video en passant par l'algorithmique avancee en C++.",
    "Je recherche une alternance pour mettre en pratique mes competences dans un environnement professionnel stimulant, tout en poursuivant ma formation.",
  ],
  ppp: "Mon objectif est de devenir developpeur fullstack capable de concevoir des applications completes, du backend a l'interface utilisateur. Le BUT Informatique m'a apporte des bases solides en architecture logicielle, gestion de projet Agile et travail collaboratif. Je souhaite approfondir ces competences en alternance avant de poursuivre vers un poste de developpeur confirme.",
  timeline: [
    {
      year: "2023 — present",
      label: "BUT Informatique — IUT Clermont Auvergne",
      accent: "cyan",
    },
    {
      year: "2023",
      label: "Baccalaureat STI2D — Lycée Pôle la Chartreuse",
      accent: "purple",
    },
  ],
};

export const skills = {
  categories: [
    {
      title: "Langages",
      icon: "code",
      accent: "cyan",
      items: [
        "PHP",
        "JavaScript",
        "TypeScript",
        "C++",
        "C#",
        "Python",
        "SQL",
        "HTML/CSS",
      ],
    },
    {
      title: "Frameworks",
      icon: "layout",
      accent: "purple",
      items: [
        "Symfony",
        "React",
        "Astro",
        "Unity",
        "Qt",
        "Tailwind CSS",
        "Vite.js",
      ],
    },
    {
      title: "Outils",
      icon: "settings",
      accent: "orange",
      items: ["Git", "GitHub", "Docker", "VS Code", "Figma", "Jira", "Blender"],
    },
    {
      title: "Methodes",
      icon: "clipboard",
      accent: "pink",
      items: ["Agile/Scrum", "TDD", "MVC", "REST API", "CI/CD", "Code Review"],
    },
  ],
  responsable: {
    performance:
      "Optimisation des assets, lazy loading, compression des medias, code splitting",
    accessibilite:
      "WCAG, prefers-reduced-motion, navigation clavier, contrastes valides",
    ecoConception:
      "Site statique (zero serveur dynamique), hebergement Netlify CDN, images WebP",
  },
};

export const contact = {
  heading: ["Travaillons", "ensemble"],
  description:
    "Interesse par mon profil ? N'hesitez pas a me contacter pour discuter d'une opportunite d'alternance ou de collaboration.",
  email: "joachimdouillard@ik.me",
  location: "Clermont-Ferrand, France",
};

export const socials = [
  { name: "GitHub", icon: "github", url: "https://github.com/JoaDouillard" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://linkedin.com/in/joachim-douillard",
  },
];

export const slides = [
  { id: "hero", label: "Accueil" },
  { id: "about", label: "Profil" },
  { id: "projects", label: "Projets" },
  { id: "skills", label: "Competences" },
  { id: "contact", label: "Contact" },
];
