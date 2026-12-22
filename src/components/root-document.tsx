import { Geist, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { htmlLang, type Locale } from "@/i18n";
import { themeScript } from "@/lib/theme-script";
import "@/app/globals.css";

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

export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={htmlLang[locale]}
      data-theme="light"
      suppressHydrationWarning
      className={`${newsreader.variable} ${geist.variable} ${dejavuMono.variable}`}
    >
      <body className="font-serif">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
