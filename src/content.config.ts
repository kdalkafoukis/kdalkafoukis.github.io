import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.string().optional(),
  heroImage: z.string().optional(),
  badge: z.string().optional(),
  tags: z
    .array(z.string())
    .refine((items) => new Set(items).size === items.length, {
      error: "tags must be unique",
    })
    .optional(),
});

export type BlogSchema = z.infer<typeof blogSchema>;

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/blog" }),
  schema: blogSchema,
});

// Projects: each file is a project page at /projects/<file name>/ and a card on
// the Projects page (and in "Featured projects" on the home page).
const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  heroImage: z.string().optional(),
  // Lower numbers are listed first; projects without one keep file-name order.
  order: z.number().optional(),
});

export type ProjectSchema = z.infer<typeof projectSchema>;

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/projects" }),
  schema: projectSchema,
});

export const collections = { blog, projects };
