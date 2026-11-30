import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A string in both site languages. */
const l10n = z.object({ el: z.string().min(1), en: z.string().min(1) });
const l10nList = z.object({ el: z.array(z.string()).min(1), en: z.array(z.string()).min(1) });

export const categories = [
  'prevention',
  'aesthetic',
  'restorative',
  'implants',
  'orthodontics',
] as const;

/** FDI two-digit tooth notation: quadrant 1–4, tooth 1–8. */
const fdiTooth = z
  .number()
  .int()
  .refine((n) => n >= 11 && n <= 48 && n % 10 >= 1 && n % 10 <= 8, {
    message: 'Teeth use FDI notation (11–18, 21–28, 31–38, 41–48).',
  });

const treatments = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/treatments' }),
  schema: z.object({
    order: z.number(),
    category: z.enum(categories),
    featured: z.boolean().default(false),
    /** true while the text is generic placeholder copy not yet reviewed by the dentist */
    placeholder: z.boolean().default(true),
    /** set when the treatment is provided together with a partner specialist */
    partner: l10n.optional(),
    title: l10n,
    summary: l10n,
    whatItIs: l10n,
    whoFor: l10n,
    steps: l10nList,
    aftercare: l10n,
  }),
});

const cases = defineCollection({
  loader: glob({
    pattern: '*/case.yaml',
    base: './src/content/cases',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z
      .object({
        order: z.number(),
        featured: z.boolean().default(false),
        /** true for illustrative example cases; shows a visible PLACEHOLDER badge */
        placeholder: z.boolean().default(false),
        consent: z.object({ obtained: z.boolean(), date: z.coerce.date().optional() }),
        title: l10n,
        summary: l10n,
        treatment: reference('treatments'),
        category: z.enum(categories),
        teeth: z.array(fdiTooth).min(1),
        visits: z.number().int().positive().optional(),
        duration: l10n.optional(),
        shade: z.object({ before: z.string(), after: z.string() }).optional(),
        concern: l10n,
        plan: l10n,
        result: l10n,
        images: z.object({
          before: image(),
          after: image(),
          gallery: z.array(z.object({ src: image(), caption: l10n })).default([]),
        }),
        alt: z.object({ before: l10n, after: l10n }),
      })
      .refine((c) => c.placeholder || c.consent.obtained, {
        message:
          'A real clinical case can only be published with the patient’s written consent (consent.obtained: true).',
      }),
});

export const collections = { treatments, cases };
