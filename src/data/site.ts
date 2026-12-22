import type { BrandIconName } from "@/components/icons";
import type { Localized } from "@/i18n";

export const site = {
  name: "Euler Alvarenga",
  url: "https://euleralvarenga.com",
  github: "https://github.com/alvarengaEuler",
};

// Sem href, o ícone aparece apagado e não é clicável.
export const socials: { name: string; icon: BrandIconName; href?: string }[] = [
  { name: "Instagram", icon: "instagram" },
  { name: "X", icon: "x" },
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/euler-alvarenga-b9704467/" },
  { name: "YouTube", icon: "youtube" },
];

// Textos entre [colchetes] ainda precisam do conteúdo real.
export const latestVideo: { title: Localized; href?: string } = {
  title: { pt: "[Título do seu vídeo]", en: "[Your video title]" },
};

export const writing: { title: Localized; href?: string }[] = [
  { title: { pt: "Blog no Hashnode", en: "Blog on Hashnode" }, href: "https://alvarenga.hashnode.dev/" },
  { title: { pt: "[Título de um texto em destaque]", en: "[Title of a featured post]" } },
];
