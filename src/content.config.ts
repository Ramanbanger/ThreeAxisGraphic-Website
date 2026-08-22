import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/* Projects are plain content files — no CMS.
   One .md file per job in src/content/projects/, filename = slug.

   Privacy rule from CLAUDE.md is enforced by convention here:
   nothing in this schema holds a street address or a plate, and
   `client` is the business name that goes on the vehicle, never a
   person's home. Keep it that way. */

export const SERVICES = [
  "decals",
  "window-graphics",
  "partial-wrap",
  "full-wrap",
] as const;

export const SERVICE_LABELS: Record<(typeof SERVICES)[number], string> = {
  decals: "Cut vinyl decals",
  "window-graphics": "Rear window graphics",
  "partial-wrap": "Partial wrap",
  "full-wrap": "Full printed wrap",
};

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      /* Only `title` and `images` are required. Everything below is
         optional because it cannot be read off a photo — fill it in
         as the shop confirms each job, and tighten this schema back
         up once the backlog is entered. */
      title: z.string(),
      client: z.string().optional(),
      vehicleType: z.string().optional(),
      service: z.enum(SERVICES).optional(),
      vinyl: z.string().optional(),
      coveragePercent: z.number().min(0).max(100).optional(),
      installYear: z.number().int().min(2000).max(2100).optional(),
      location: z.string().optional(),

      /* Real work photos only. `view` drives the Before/After pill
         on the project card; `alt` describes the WORK, not the
         client, and must not name a street or read a plate. */
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            view: z.enum(["before", "after", "detail"]).default("detail"),
            caption: z.string().optional(),
          }),
        )
        .default([]),

      summary: z.string().optional(),
    }),
  /* Longer notes go in the markdown body, below the frontmatter. */
});

export const collections = { projects };
