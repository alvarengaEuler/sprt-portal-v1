import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/data/site";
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
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.tagline,
};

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
