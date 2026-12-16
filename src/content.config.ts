import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(["start", "guides", "reference", "operations"]),
    sectionOrder: z.number(),
    order: z.number(),
    lang: z.enum(["en", "de"]),
    slugKey: z.string(),
    githubPath: z.string().optional(),
    agentPrompt: z.string().optional(),
    docKind: z.enum(["overview", "tutorial", "guide", "reference", "runbook"]).optional(),
    nextSteps: z
      .array(
        z.object({
          slug: z.string(),
          title: z.string(),
          reason: z.string(),
        }),
      )
      .optional(),
  }),
});

export const collections = { docs };
