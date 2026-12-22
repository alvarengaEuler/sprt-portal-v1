import type { Localized } from "@/i18n";

type StatusStyle = { label: Localized; color: string; text: string; textDark: string };

export const statuses = {
  success: { label: { pt: "Sucesso", en: "Success" }, color: "#3f9d5a", text: "#1f6b38", textDark: "#86d79d" },
  paused: { label: { pt: "Pausado", en: "Paused" }, color: "#e09a2b", text: "#845208", textDark: "#f0bd6a" },
  failed: { label: { pt: "Falhou", en: "Failed" }, color: "#d64b45", text: "#a82f2a", textDark: "#f59a95" },
  nonprofit: { label: { pt: "Sem fins lucrativos", en: "Not for profit" }, color: "#8d52dd", text: "#6a34b5", textDark: "#c7a4f7" },
  building: { label: { pt: "Em construção", en: "Building" }, color: "#3f78e0", text: "#2657b0", textDark: "#9dbdfa" },
} satisfies Record<string, StatusStyle>;

export type Status = keyof typeof statuses;

export type Project = {
  name: string;
  year: number;
  status: Status;
  description: Localized;
};

// Lista provisória, feita com os repositórios públicos. Os status são exemplos.
// Depois de trocar pelos reais, mude para false e o aviso some do site.
export const statusesAreSamples = true;

// Do mais novo ao mais antigo. O widget e a timeline são calculados desta lista.
export const projects: Project[] = [
  {
    name: "SealClub",
    year: 2026,
    status: "building",
    description: {
      pt: "E-commerce com checkout transparente do Mercado Pago.",
      en: "E-commerce with a built-in Mercado Pago checkout.",
    },
  },
  {
    name: "WaterYo",
    year: 2025,
    status: "paused",
    description: {
      pt: "App mobile para lembrar de beber água, inspirado no Water Llama.",
      en: "Mobile app that reminds you to drink water, inspired by Water Llama.",
    },
  },
  {
    name: "Zap Buss",
    year: 2025,
    status: "nonprofit",
    description: {
      pt: "App para listar os horários de ônibus da sua cidade.",
      en: "App that lists the bus schedules in your city.",
    },
  },
  {
    name: "Laudde Vet",
    year: 2025,
    status: "success",
    description: {
      pt: "SaaS para gerenciar laudos veterinários.",
      en: "SaaS for managing veterinary reports.",
    },
  },
  {
    name: "Link Forest",
    year: 2025,
    status: "failed",
    description: {
      pt: "Microblog para criar florestas de links.",
      en: "Microblog for growing link forests.",
    },
  },
  {
    name: "BubbleSpark",
    year: 2025,
    status: "failed",
    description: {
      pt: "Plataforma básica de gestão de leads para redes sociais.",
      en: "Basic lead management platform for social media.",
    },
  },
  {
    name: "Bemzinho",
    year: 2024,
    status: "nonprofit",
    description: { pt: "App para o Dia dos Namorados.", en: "An app for Valentine’s Day." },
  },
  {
    name: "WhatsApp Link",
    year: 2024,
    status: "paused",
    description: {
      pt: "Gera um link direto com mensagem para o WhatsApp.",
      en: "Generates a direct WhatsApp link with a message.",
    },
  },
  {
    name: "Playlistron",
    year: 2022,
    status: "failed",
    description: {
      pt: "App de automação de rádio inspirado no Playlist Digital.",
      en: "Radio automation app inspired by Playlist Digital.",
    },
  },
];

export const statusKeys = Object.keys(statuses) as Status[];

export const statusCounts = Object.fromEntries(
  statusKeys.map((key) => [key, projects.filter((p) => p.status === key).length]),
) as Record<Status, number>;

export const hitRate = projects.length
  ? Math.round((statusCounts.success / projects.length) * 100)
  : 0;

export const projectsByYear = [...new Set(projects.map((p) => p.year))]
  .sort((a, b) => b - a)
  .map((year) => ({ year, items: projects.filter((p) => p.year === year) }));
