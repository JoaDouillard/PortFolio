import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    titleDisplay: z.string().optional(),
    date: z.string(),
    tech: z.array(z.string()),
    category: z.enum(['web', 'software', 'game', 'other']),
    accent: z.enum(['cyan', 'purple', 'pink', 'orange']),
    thumbnail: z.string().optional(),
    github: z.string(),
    description: z.string(),
    order: z.number().default(0),
    projectType: z.string().optional(),
    duration: z.string().optional(),
    teamSize: z.string().optional(),
    contextLabel: z.string().optional(),
    context: z.string().optional(),
    objectives: z.array(z.string()).optional(),
    missions: z.array(z.string()).optional(),
    steps: z.array(z.string()).optional(),
    skillsTechnical: z.array(z.string()).optional(),
    skillsTransversal: z.array(z.string()).optional(),
    skillsHuman: z.array(z.string()).optional(),
    responsibleTech: z.string().optional(),
    tools: z.array(z.string()).optional(),
    demoVideo: z.string().optional(),
    detailsMedia: z.string().optional(),
    detailsPoster: z.string().optional(),
    // true = la carte de /projects joue la demo au survol au lieu d'afficher la vignette
    cardVideo: z.boolean().default(false),
  }),
});

export const collections = { projects };
