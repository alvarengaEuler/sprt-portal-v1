import type { ReactNode } from "react";
import type { Locale } from "@/i18n";
import { ExternalLink } from "./external-link";
import { ExternalArrow, Icon, type LineIconName } from "./icons";

type Props = {
  title: string;
  description: string;
  href: string;
  icon: LineIconName;
  locale: Locale;
  art: ReactNode;
  tag?: string;
  featured?: boolean;
};

export function ProjectCard({ title, description, href, icon, locale, art, tag, featured }: Props) {
  return (
    <li className={featured ? "sm:col-span-2" : undefined}>
      <ExternalLink href={href} locale={locale} className="group block rounded-lg">
        <div aria-hidden="true" className="@container relative aspect-[1.91] overflow-hidden rounded-lg font-sans">
          {art}
          <div className="absolute inset-0 rounded-lg border border-black/12 transition-colors group-hover:border-black/40 dark:border-white/12 dark:group-hover:border-white/40" />
        </div>
        <div className="mt-2.5 flex items-center gap-2 pl-0.5">
          <Icon name={icon} />
          <h3 className="text-lg leading-[1.625rem] font-medium tracking-[-0.02em]">{title}</h3>
          {tag && <span className="text-label tracking-wider text-[#2f7a46] dark:text-[#7fe0ac]">{tag}</span>}
        </div>
        <p className="text-label mt-0.5 pl-0.5 text-pretty text-muted">
          {description}
          <span className="whitespace-nowrap">
            {"\u2060"}
            <ExternalArrow />
          </span>
        </p>
      </ExternalLink>
    </li>
  );
}
