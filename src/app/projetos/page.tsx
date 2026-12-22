import type { Metadata } from "next";
import Link from "next/link";
import { hitRateLabel, SampleNotice, StatusBar, statsSummary } from "@/components/project-stats";
import { projectsByYear, statusCounts, statuses, statusKeys } from "@/data/projects";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const title = "Quantas vezes eu já falhei";
const description = "Tudo o que já criei, do mais novo ao mais antigo: SaaS, apps mobile e web, com o que deu certo e o que falhou.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/projetos" });

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-[680px] px-6 pt-9 pb-10">
      <Link href="/" className="text-label inline-flex min-h-11 items-center text-muted hover:text-ink">
        ← {site.name}
      </Link>
      <h1 className="mt-[18px] mb-2.5 text-[34px] leading-10 tracking-[-0.025em] text-balance">
        {title}
      </h1>
      <p className="mb-6 text-lg leading-[27px] text-pretty text-[#555] italic">
        Tudo o que já criei, do mais novo ao mais antigo.
      </p>

      <StatusBar />
      <p className="text-label mt-3.5 flex flex-wrap gap-x-3.5 text-muted">
        <span>{statsSummary}</span>
        <span className="text-ink">{hitRateLabel}</span>
      </p>
      <ul className="text-label mt-3 flex flex-wrap gap-x-[18px] gap-y-1.5 text-body">
        {statusKeys.map((key) => (
          <li key={key} className="flex items-center gap-[7px] whitespace-nowrap">
            <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: statuses[key].color }} />
            {statuses[key].label} {statusCounts[key]}
          </li>
        ))}
      </ul>
      <div className="mt-3.5 flex">
        <SampleNotice />
      </div>

      <div className="mt-11 ml-[5px]">
        {projectsByYear.map(({ year, items }) => (
          <section key={year} className="relative border-l border-[#d6d6d6] pb-11 pl-8 last:pb-0">
            <span aria-hidden="true" className="absolute top-[7px] -left-[5px] size-[9px] rounded-full bg-[#8a8a8a]" />
            <h2 className="mb-[18px] font-mono text-sm leading-[22px] text-[#444]">{year}</h2>
            <ul className="flex flex-col gap-[26px]">
              {items.map((project) => {
                const status = statuses[project.status];
                return (
                  <li key={project.name} className="flex gap-3.5">
                    <span aria-hidden="true" className="mt-2 size-[11px] shrink-0 rounded-full" style={{ backgroundColor: status.color }} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-[19px] leading-[27px] font-medium tracking-[-0.02em]">{project.name}</h3>
                        <span className={`text-label rounded-full px-[9px] whitespace-nowrap ${status.badge}`}>
                          {status.label}
                        </span>
                      </div>
                      <p className="mt-[3px] text-[16.5px] leading-[25px] text-pretty text-body">{project.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
