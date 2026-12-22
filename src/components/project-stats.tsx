import { hitRate, projects, statusCounts, statuses, statusesAreSamples, statusKeys } from "@/data/projects";

const count = (n: number, one: string, many: string) => `${n}\u00a0${n === 1 ? one : many}`;

export const statsSummary = [
  count(projects.length, "projeto", "projetos"),
  count(statusCounts.failed, "falha", "falhas"),
  count(statusCounts.success, "sucesso", "sucessos"),
].join(" · ");

export const hitRateLabel = `~${hitRate}% de acerto`;

export function StatusBar() {
  const used = statusKeys.filter((key) => statusCounts[key] > 0);
  return (
    <span
      role="img"
      aria-label={used.map((key) => `${statuses[key].label}: ${statusCounts[key]}`).join(", ")}
      className="flex h-[9px] overflow-hidden rounded-full"
    >
      {used.map((key) => (
        <span key={key} style={{ flexGrow: statusCounts[key], backgroundColor: statuses[key].color }} />
      ))}
    </span>
  );
}

export function SampleNotice() {
  if (!statusesAreSamples) return null;
  return (
    <span className="text-label rounded bg-[#fbf0dc] px-1.5 whitespace-nowrap text-[#845208]">
      status de exemplo
    </span>
  );
}
