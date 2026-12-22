import { z } from "zod";

// Conteúdo que a área privada (/admin) edita.

const text = (max: number) => z.string().trim().max(max, `Use até ${max} caracteres.`);
const required = (max: number) => text(max).min(1, "Preencha este campo.");
const link = text(500).refine((value) => {
  if (!value) return true;
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}, "Use um endereço completo, começando com https://");

const localized = (field: z.ZodString) => z.object({ pt: field, en: field });

export const artKeys = [
  "laudde",
  "whatsapp",
  "bus",
  "forest",
  "heart",
  "text-green",
  "text-blue",
  "text-sand",
  "text-dark",
] as const;
export type ArtKey = (typeof artKeys)[number];

export const socialKeys = ["instagram", "x", "linkedin", "youtube"] as const;
export type SocialKey = (typeof socialKeys)[number];

export const contentSchema = z.object({
  socials: z.object({ instagram: link, x: link, linkedin: link, youtube: link }),
  video: z.object({ title: localized(text(140)), href: link }),
  projects: z
    .array(
      z.object({
        id: required(60),
        title: required(60),
        tag: text(16),
        description: localized(required(120)),
        href: link.refine((value) => value !== "", "Preencha este campo."),
        art: z.enum(artKeys),
      }),
    )
    .max(30),
  writing: z
    .array(z.object({ id: required(60), title: localized(required(140)), href: link }))
    .max(30),
});

export type Content = z.infer<typeof contentSchema>;

// Usado enquanto nada foi salvo na área privada.
// Textos entre [colchetes] ainda precisam do conteúdo real.
export const defaultContent: Content = {
  socials: {
    instagram: "https://www.instagram.com/euler.alvarenga/",
    x: "https://x.com/rellueu",
    linkedin: "https://www.linkedin.com/in/euler-alvarenga-b9704467/",
    youtube: "",
  },
  video: { title: { pt: "[Título do seu vídeo]", en: "[Your video title]" }, href: "" },
  projects: [
    {
      id: "laudde-vet",
      title: "Laudde Vet",
      tag: "",
      description: { pt: "SaaS para gerenciar laudos veterinários", en: "SaaS for managing veterinary reports" },
      href: "https://laudde-vet.vercel.app",
      art: "laudde",
    },
    {
      id: "whatsapp-link",
      title: "WhatsApp Link",
      tag: "BETA",
      description: { pt: "link direto com mensagem", en: "direct link with a message" },
      href: "https://wp-link.vercel.app",
      art: "whatsapp",
    },
    {
      id: "zap-buss",
      title: "Zap Buss",
      tag: "",
      description: { pt: "horários de ônibus da sua cidade", en: "bus schedules in your city" },
      href: "https://zapbuss.vercel.app",
      art: "bus",
    },
    {
      id: "link-forest",
      title: "Link Forest",
      tag: "",
      description: { pt: "microblog para criar florestas de links", en: "microblog for growing link forests" },
      href: "https://link-forest.vercel.app",
      art: "forest",
    },
    {
      id: "bemzinho",
      title: "Bemzinho",
      tag: "",
      description: { pt: "app para o Dia dos Namorados", en: "an app for Valentine’s Day" },
      href: "https://bemzinho.vercel.app",
      art: "heart",
    },
  ],
  writing: [
    { id: "hashnode", title: { pt: "Blog no Hashnode", en: "Blog on Hashnode" }, href: "https://alvarenga.hashnode.dev/" },
    { id: "destaque", title: { pt: "[Título de um texto em destaque]", en: "[Title of a featured post]" }, href: "" },
  ],
};
