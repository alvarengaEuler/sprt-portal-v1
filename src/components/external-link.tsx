import type { ReactNode } from "react";
import { dictionaries, type Locale } from "@/i18n";

type Props = { href: string; locale: Locale; className?: string; children: ReactNode };

export function ExternalLink({ href, locale, className, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {dictionaries[locale].opensInNewTab}</span>
    </a>
  );
}
