import { site } from "@/data/site";
import { dictionaries, paths } from "@/i18n";
import { shareCard, shareCardSize } from "@/lib/share-card";

const t = dictionaries.en;

export const alt = `${site.name}: ${t.tagline}`;
export const size = shareCardSize;
export const contentType = "image/png";

export default function Image() {
  return shareCard({ title: site.name, subtitle: t.tagline, path: paths.home.en });
}
