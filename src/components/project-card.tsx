import type { ReactNode } from "react";
import type { Locale } from "@/i18n";
import { ExternalLink } from "./external-link";
import { ExternalArrow, Icon, RightArrow, type LineIconName } from "./icons";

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

/** No celular é uma linha de lista; a partir de 600px, um card com ilustração. */
export function ProjectCard({ title, description, href, icon, locale, art, tag, featured }: Props) {
  return (
    <li className={featured ? "sm:col-span-2" : undefined}>
      <ExternalLink
        href={href}
        locale={locale}
        className="group flex items-center justify-between gap-4 rounded-lg py-3 sm:block sm:py-0"
      >
        <div
          aria-hidden="true"
          className="@container relative hidden aspect-[1.91] overflow-hidden rounded-lg font-sans sm:block"
        >
          {art}
          <div className="absolute inset-0 rounded-lg border border-black/12 transition-colors group-hover:border-black/40 dark:border-white/12 dark:group-hover:border-white/40" />
        </div>
        <div className="min-w-0 text-pretty">
          <div className="inline items-center gap-2 sm:mt-2.5 sm:flex sm:pl-0.5">
            {featured && (
              <span aria-hidden="true" className="mr-2 text-[15px] sm:hidden">
                📌
              </span>
            )}
            <span className="hidden sm:block">
              <Icon name={icon} />
            </span>
            <h3 className="inline text-lg leading-[1.625rem] font-medium tracking-[-0.02em]">{title}</h3>
            {tag && (
              <span className="text-label tracking-wider text-[#2f7a46] max-sm:ml-1.5 dark:text-[#7fe0ac]">{tag}</span>
            )}
          </div>{" "}
          <p className="inline text-base leading-[1.625rem] text-muted max-sm:before:content-['('] max-sm:after:content-[')'] sm:mt-0.5 sm:block sm:pl-0.5 sm:font-mono sm:text-[0.71875rem] sm:leading-[1.1875rem]">
            {description}
            <span className="hidden whitespace-nowrap sm:inline">
              {"\u2060"}
              <ExternalArrow />
            </span>
          </p>
        </div>
        <span className="shrink-0 text-muted sm:hidden">
          <RightArrow />
        </span>
      </ExternalLink>
    </li>
  );
}
