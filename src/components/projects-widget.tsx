import Link from "next/link";
import { dictionaries, paths, type Locale } from "@/i18n";
import { RightArrow } from "./icons";
import { hitRateLabel, SampleNotice, StatusBar, statsSummary } from "./project-stats";

export function ProjectsWidget({ locale }: { locale: Locale }) {
  return (
    <Link
      href={paths.projects[locale]}
      className="flex flex-col gap-3 rounded-xl border border-line px-[18px] py-4 transition-colors hover:border-muted"
    >
      <span className="flex items-center justify-between gap-3 text-muted">
        <span className="text-item text-ink">{dictionaries[locale].timelineTitle}</span>
        <RightArrow />
      </span>
      <StatusBar locale={locale} />
      <span className="text-label text-muted">{statsSummary(locale)}</span>
      <span className="text-label flex items-center justify-between gap-3">
        {hitRateLabel(locale)}
        <SampleNotice locale={locale} />
      </span>
    </Link>
  );
}
