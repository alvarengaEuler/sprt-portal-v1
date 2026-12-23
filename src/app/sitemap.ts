import type { MetadataRoute } from "next";
import { locales, paths, type PageKey } from "@/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(paths) as PageKey[]).flatMap((page) =>
    locales.map((locale) => ({
      url: absoluteUrl(paths[page][locale]),
      alternates: { languages: languageAlternates(page) },
    })),
  );
}
