import Link from "next/link";
import { projectsByYear, statusCounts, statuses, statusKeys } from "@/data/projects";
import { site } from "@/data/site";
import { dictionaries, paths, type Locale } from "@/i18n";
import { hitRateLabel, SampleNotice, StatusBadge, StatusBar, statsSummary } from "./project-stats";
import { SettingsBar } from "./settings-bar";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <div className="relative mx-auto max-w-[680px] px-6 pt-13 pb-10">
      <SettingsBar locale={locale} page="projects" />
      <main>
        <Link href={paths.home[locale]} className="text-label inline-flex min-h-11 items-center text-muted hover:text-ink">
          ← {site.name}
        </Link>
        <h1 className="mt-3 mb-2.5 text-[34px] leading-10 tracking-[-0.025em] text-balance">{t.timelineTitle}</h1>
        <p className="mb-6 text-lg leading-[27px] text-pretty text-body italic">{t.timelineSubtitle}</p>

        <StatusBar locale={locale} />
        <p className="text-label mt-3.5 flex flex-wrap gap-x-3.5 text-muted">
          <span>{statsSummary(locale)}</span>
          <span className="text-ink">{hitRateLabel(locale)}</span>
        </p>
        <ul className="text-label mt-3 flex flex-wrap gap-x-[18px] gap-y-1.5 text-body">
          {statusKeys.map((key) => (
            <li key={key} className="flex items-center gap-[7px] whitespace-nowrap">
              <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: statuses[key].color }} />
              {statuses[key].label[locale]} {statusCounts[key]}
            </li>
          ))}
        </ul>
        <div className="mt-3.5 flex">
          <SampleNotice locale={locale} />
        </div>

        <div className="mt-11 ml-[5px]">
          {projectsByYear.map(({ year, items }) => (
            <section key={year} className="relative border-l border-line pb-11 pl-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-[7px] -left-[5px] size-[9px] rounded-full bg-[#8a8a8a]" />
              <h2 className="mb-[18px] font-mono text-sm leading-[22px] text-body">{year}</h2>
              <ul className="flex flex-col gap-[26px]">
                {items.map((project) => (
                  <li key={project.name} className="flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-[11px] shrink-0 rounded-full"
                      style={{ backgroundColor: statuses[project.status].color }}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-[19px] leading-[27px] font-medium tracking-[-0.02em]">{project.name}</h3>
                        <StatusBadge status={project.status} locale={locale} />
                      </div>
                      <p className="mt-[3px] text-[16.5px] leading-[25px] text-pretty text-body">{project.description[locale]}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
