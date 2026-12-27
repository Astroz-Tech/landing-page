import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./public/blog", pattern: "**/*.mdx" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
    image: z
      .string()
      .refine((value) => value.startsWith("/blog/images/"), "image must start with /blog/images/")
      .optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: "./public/projects", pattern: "**/*.mdx" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number().int(),
    url: z
      .string()
      .refine((value) => value.startsWith("https://"), "url must start with https://")
      .optional(),
  }),
});

export const collections = { blog, projects };
