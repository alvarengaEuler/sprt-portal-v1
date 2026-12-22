import { dictionaries, paths } from "@/i18n";
import { shareCard, shareCardSize } from "@/lib/share-card";

const t = dictionaries.en;

export const alt = `${t.timelineTitle}: ${t.timelineCard}`;
export const size = shareCardSize;
export const contentType = "image/png";

export default function Image() {
  return shareCard({ title: t.timelineTitle, subtitle: t.timelineCard, path: paths.projects.en });
}
