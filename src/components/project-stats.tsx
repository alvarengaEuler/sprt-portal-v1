import type { CSSProperties } from "react";
import { hitRate, projects, statusCounts, statuses, statusesAreSamples, statusKeys, type Status } from "@/data/projects";
import { dictionaries, type Locale } from "@/i18n";

type Props = { locale: Locale };

export function statsSummary(locale: Locale) {
  const t = dictionaries[locale];
  return [
    t.projectCount(projects.length),
    t.failureCount(statusCounts.failed),
    t.successCount(statusCounts.success),
  ].join(" · ");
}

export const hitRateLabel = (locale: Locale) => dictionaries[locale].hitRate(hitRate);

export function StatusBar({ locale }: Props) {
  const used = statusKeys.filter((key) => statusCounts[key] > 0);
  return (
    <span
      role="img"
      aria-label={used.map((key) => `${statuses[key].label[locale]}: ${statusCounts[key]}`).join(", ")}
      className="flex h-[9px] overflow-hidden rounded-full"
    >
      {used.map((key) => (
        <span key={key} style={{ flexGrow: statusCounts[key], backgroundColor: statuses[key].color }} />
      ))}
    </span>
  );
}

export function StatusBadge({ status, locale }: Props & { status: Status }) {
  const { label, color, text, textDark } = statuses[status];
  return (
    <span
      style={{ "--tint": color, "--text": text, "--text-dark": textDark } as CSSProperties}
      className="text-label rounded-full bg-(--tint)/14 px-[9px] whitespace-nowrap text-(--text) dark:bg-(--tint)/22 dark:text-(--text-dark)"
    >
      {label[locale]}
    </span>
  );
}

export function SampleNotice({ locale }: Props) {
  if (!statusesAreSamples) return null;
  return (
    <span className="text-label rounded bg-[#fbf0dc] px-1.5 whitespace-nowrap text-[#845208] dark:bg-[#3d3013] dark:text-[#f3c96b]">
      {dictionaries[locale].sampleStatuses}
    </span>
  );
}
