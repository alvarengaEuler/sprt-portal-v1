import type { Metadata } from "next";
import { site } from "@/data/site";
import { dictionaries, htmlLang, locales, ogLocale, paths, type Locale, type PageKey } from "@/i18n";

// Nas versões de teste da Vercel, as imagens dos cards vêm da própria versão de teste.
export const baseUrl =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL
    ? `https://${process.env.VERCEL_BRANCH_URL}`
    : site.url;

export const absoluteUrl = (path: string) => new URL(path, site.url).href;

export function languageAlternates(page: PageKey) {
  return {
    ...Object.fromEntries(locales.map((l) => [htmlLang[l], absoluteUrl(paths[page][l])])),
    "x-default": absoluteUrl(paths[page].pt),
  };
}

export function pageMetadata(page: PageKey, locale: Locale): Metadata {
  const t = dictionaries[locale];
  const title = page === "home" ? t.homeTitle : t.timelineTitle;
  const description = page === "home" ? t.homeDescription : t.timelineDescription;
  const url = absoluteUrl(paths[page][locale]);

  return {
    metadataBase: new URL(baseUrl),
    title: page === "home" ? title : `${title} | ${site.name}`,
    description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      siteName: site.name,
      url,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
