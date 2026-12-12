import { z } from "zod";

export const categories = {
  desenvolvimento: "Desenvolvimento",
  dados: "Dados",
  ia: "IA",
  automacao: "Automação",
  saas: "SaaS",
  bi: "BI",
} as const;

const text = z.string().trim().min(1);
const list = z.array(text).min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const localAsset = z
  .string()
  .regex(/^\/assets\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.[a-z0-9]+$/);
export const publicUrl = z.url().refine((value) => {
  const url = URL.parse(value);
  return (
    url !== null &&
    url.protocol === "https:" &&
    !url.username &&
    !url.password &&
    !url.port
  );
}, "Use uma URL HTTPS pública sem credenciais nem porta.");
const email = z
  .email()
  .refine((value) => !value.toLowerCase().endsWith("@example.com"));
const image = z.strictObject({
  src: localAsset,
  alt: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const project = z
  .strictObject({
    slug,
    title: text,
    summary: text,
    introduction: text,
    categories: z
      .array(z.enum(Object.keys(categories) as [keyof typeof categories]))
      .min(1),
    status: z.enum([
      "Aplicação prática",
      "Em desenvolvimento — fase de testes",
      "Concluído",
    ]),
    participation: text.optional(),
    period: text.optional(),
    featured: z.boolean().default(false),
    showInCareer: z.boolean().optional(),
    public: z.boolean().default(true),
    visual: z.enum(["saas", "bi", "python", "sql", "portfolio"]),
    example: z.enum(["sales-dashboard", "sales-sql", "portfolio"]).optional(),
    image: image.optional(),
    context: text.optional(),
    problem: text.optional(),
    solution: text.optional(),
    model: text.optional(),
    next: text.optional(),
    contributions: list.optional(),
    technologies: list.optional(),
    implemented: list.optional(),
    planned: z
      .array(z.strictObject({ title: text, items: list }))
      .min(1)
      .optional(),
    challenges: list.optional(),
    results: list.optional(),
    breakdown: z
      .strictObject({
        title: text,
        description: text,
        entries: z
          .array(
            z.strictObject({ label: text, count: z.number().int().positive() }),
          )
          .min(2),
      })
      .optional(),
    learnings: list.optional(),
    demo: publicUrl.optional(),
    repository: publicUrl.optional(),
    sourceNote: text.optional(),
    documentation: publicUrl.optional(),
  })
  .refine(
    (value) => new Set(value.categories).size === value.categories.length,
    {
      path: ["categories"],
      message: "Categorias duplicadas.",
    },
  )
  .refine(
    (value) => (!value.featured && !value.showInCareer) || value.public,
    "Um projeto em destaque ou na trajetória deve ser público.",
  )
  .refine(
    (value) => !value.sourceNote || !value.repository,
    "Um projeto com aviso de código indisponível não pode ter link de repositório.",
  );

const certificate = z.strictObject({
  title: text,
  language: z.enum(["pt-BR", "en"]).optional(),
  issuer: text,
  period: text,
  credential: publicUrl.optional(),
  code: text.optional(),
  hours: z.number().positive().optional(),
  skills: list.optional(),
});

export const portfolioSchema = z
  .strictObject({
    profile: z.strictObject({
      name: text,
      position: text,
      tagline: text,
      biography: list,
      portrait: image.extend({ small: localAsset.optional() }).optional(),
      github: publicUrl,
      linkedin: publicUrl.optional(),
      email: email.optional(),
      resume: localAsset.refine((value) => value.endsWith(".pdf")).optional(),
    }),
    areas: z
      .array(
        z.strictObject({
          title: text,
          icon: z.enum(["code", "chart", "spark", "layers"]),
        }),
      )
      .min(1),
    skills: z
      .array(
        z.strictObject({
          title: text,
          applied: list.optional(),
          learning: list.optional(),
          interests: list.optional(),
        }),
      )
      .length(6)
      .refine((skills) =>
        skills.every(
          (skill) => skill.applied || skill.learning || skill.interests,
        ),
      ),
    projects: z.array(project).min(1),
    experiences: z.array(
      z.strictObject({
        title: text,
        kind: text,
        catalogSlug: slug.optional(),
        sourceNote: text.optional(),
        period: text.optional(),
        organization: text.optional(),
        summary: text,
        contributions: list.optional(),
      }),
    ),
    education: z.array(
      z.strictObject({
        title: text,
        institution: text,
        period: text.optional(),
      }),
    ),
    certificates: z.array(certificate),
  })
  .superRefine((content, context) => {
    const used = new Set<string>();
    content.projects.forEach(({ slug }, index) => {
      if (used.has(slug)) {
        context.addIssue({
          code: "custom",
          path: ["projects", index, "slug"],
          message: "Slug duplicado.",
        });
      }
      used.add(slug);
    });
    if (content.projects.filter((item) => item.featured).length > 1) {
      context.addIssue({
        code: "custom",
        path: ["projects"],
        message: "Selecione um projeto principal.",
      });
    }
  });

export type Portfolio = z.output<typeof portfolioSchema>;
export type Project = Portfolio["projects"][number];
export type Category = keyof typeof categories;
