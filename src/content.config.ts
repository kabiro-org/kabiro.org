import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(["getting-started", "product", "remote-dev", "operations"]),
    sectionOrder: z.number().int(),
    order: z.number().int(),
    lang: z.enum(["en", "de"]),
    slugKey: z.string(),
    githubPath: z.string().optional(),
    agentPrompt: z.string().optional(),
  }),
});

export const collections = { docs };
