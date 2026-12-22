import Link from "next/link";
import { RightArrow } from "./icons";
import { hitRateLabel, SampleNotice, StatusBar, statsSummary } from "./project-stats";

export function ProjectsWidget() {
  return (
    <Link
      href="/projetos"
      className="flex flex-col gap-3 rounded-xl border border-line px-[18px] py-4 transition-colors hover:border-[#8a8a8a]"
    >
      <span className="flex items-center justify-between gap-3 text-muted">
        <span className="text-item text-ink">Quantas vezes eu já falhei</span>
        <RightArrow />
      </span>
      <StatusBar />
      <span className="text-label text-muted">{statsSummary}</span>
      <span className="text-label flex items-center justify-between gap-3">
        {hitRateLabel}
        <SampleNotice />
      </span>
    </Link>
  );
}
