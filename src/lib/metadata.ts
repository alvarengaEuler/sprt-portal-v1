import type { Metadata } from "next";
import { site } from "@/data/site";

export const homeTitle = `${site.name} | SaaS, IA e apps mobile e web`;

// Nas versões de teste da Vercel, as imagens dos cards vêm da própria versão de teste.
export const baseUrl =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL
    ? `https://${process.env.VERCEL_BRANCH_URL}`
    : site.url;

type Page = { title: string; description: string; path: string };

export function pageMetadata({ title, description, path }: Page): Metadata {
  return {
    title,
    description,
    alternates: { canonical: new URL(path, site.url) },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: site.name,
      url: new URL(path, site.url),
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
