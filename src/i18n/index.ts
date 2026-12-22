export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export type Localized = Record<Locale, string>;

export const htmlLang: Localized = { pt: "pt-BR", en: "en" };
export const ogLocale: Localized = { pt: "pt_BR", en: "en_US" };

export const paths = {
  home: { pt: "/", en: "/en" },
  projects: { pt: "/projetos", en: "/en/projects" },
} satisfies Record<string, Localized>;

export type PageKey = keyof typeof paths;

const plural = (one: string, many: string) => (n: number) => `${n}\u00a0${n === 1 ? one : many}`;

const pt = {
  tagline: "SaaS, IA e apps mobile e web.",
  homeTitle: "Euler Alvarenga | SaaS, IA e apps mobile e web",
  homeDescription:
    "Euler Alvarenga cria SaaS, produtos com IA e apps mobile e web. Conheça os projetos, o que deu certo e o que falhou.",
  photoAlt: "Foto de Euler Alvarenga",
  skipToProjects: "Pular para os projetos",
  socials: "Redes sociais",
  settings: "Tema e idioma",
  toggleTheme: "Alternar entre tema claro e escuro",
  switchLanguage: "View in English",
  opensInNewTab: "(abre em outra aba)",
  projects: "No que estou trabalhando // o que já criei",
  latestVideo: "Último vídeo",
  videoCover: "capa do vídeo",
  watch: "assistir",
  writing: "Textos",
  read: "ler",
  timelineTitle: "Quantas vezes eu já falhei",
  timelineSubtitle: "Tudo o que já criei, do mais novo ao mais antigo.",
  timelineDescription:
    "Tudo o que já criei, do mais novo ao mais antigo: SaaS, apps mobile e web, com o que deu certo e o que falhou.",
  timelineCard: "Todos os projetos de Euler Alvarenga",
  projectCount: plural("projeto", "projetos"),
  failureCount: plural("falha", "falhas"),
  successCount: plural("sucesso", "sucessos"),
  hitRate: (rate: number) => `~${rate}% de acerto`,
  sampleStatuses: "status de exemplo",
  newsletter: {
    title: "De 0 a 3 emails por ano, quando eu lançar algo novo ou tiver algo bom para contar",
    label: "Seu email",
    placeholder: "seu email",
    submit: "Assinar",
    note: "cancele quando quiser",
    invalid: "Confira o email e tente de novo.",
    closed: "As inscrições ainda não abriram. Seu email não foi salvo.",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  tagline: "SaaS, AI, mobile and web apps.",
  homeTitle: "Euler Alvarenga | SaaS, AI, mobile and web apps",
  homeDescription:
    "Euler Alvarenga builds SaaS, AI products, and mobile and web apps. See the projects, what worked and what failed.",
  photoAlt: "Photo of Euler Alvarenga",
  skipToProjects: "Skip to projects",
  socials: "Social links",
  settings: "Theme and language",
  toggleTheme: "Switch between light and dark theme",
  switchLanguage: "Ver em português",
  opensInNewTab: "(opens in a new tab)",
  projects: "Things I’m working on // things I’ve built",
  latestVideo: "Latest video",
  videoCover: "video cover",
  watch: "watch",
  writing: "Writing",
  read: "read",
  timelineTitle: "How many times I’ve failed so far",
  timelineSubtitle: "Everything I’ve built, newest first.",
  timelineDescription:
    "Everything I’ve built, newest first: SaaS, mobile and web apps, with what worked and what failed.",
  timelineCard: "Every project by Euler Alvarenga",
  projectCount: plural("project", "projects"),
  failureCount: plural("failure", "failures"),
  successCount: plural("success", "successes"),
  hitRate: (rate) => `~${rate}% hit rate`,
  sampleStatuses: "sample statuses",
  newsletter: {
    title: "0 to 3 emails a year, when I launch something new or have something good to share",
    label: "Your email",
    placeholder: "your email",
    submit: "Subscribe",
    note: "unsubscribe anytime",
    invalid: "Check your email and try again.",
    closed: "Sign-ups aren’t open yet. Your email was not saved.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { pt, en };
