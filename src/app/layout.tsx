import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/data/site";
import { baseUrl, homeTitle } from "@/lib/metadata";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const dejavuMono = localFont({
  src: "../fonts/dejavu-mono-400.woff2",
  weight: "400",
  variable: "--font-dejavu-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: homeTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${geist.variable} ${dejavuMono.variable}`}
    >
      <body className="font-serif">{children}</body>
    </html>
  );
}
