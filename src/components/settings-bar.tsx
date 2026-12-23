import { dictionaries, htmlLang, paths, type Locale, type PageKey } from "@/i18n";
import { ThemeToggle } from "./theme-toggle";

export function SettingsBar({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = dictionaries[locale];
  const other: Locale = locale === "pt" ? "en" : "pt";
  return (
    <nav aria-label={t.settings} className="absolute top-0 right-2 flex items-center sm:right-5">
      {/* Os idiomas têm layouts raiz diferentes, então a troca recarrega a página. */}
      <a
        href={paths[page][other]}
        hrefLang={htmlLang[other]}
        lang={htmlLang[other]}
        aria-label={`${other.toUpperCase()}, ${t.switchLanguage}`}
        className="text-label flex size-11 items-center justify-center text-muted hover:text-ink"
      >
        {other.toUpperCase()}
      </a>
      <ThemeToggle label={t.toggleTheme} />
    </nav>
  );
}
