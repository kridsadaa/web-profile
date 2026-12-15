import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    period: z.string(),
    summary: z.string(),
    image: z.string(),
    imageAlt: z.string(),
  }),
});

export const collections = { projects };
