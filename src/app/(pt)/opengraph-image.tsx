import { site } from "@/data/site";
import { dictionaries } from "@/i18n";
import { shareCard, shareCardSize } from "@/lib/share-card";

const t = dictionaries.pt;

export const alt = `${site.name}: ${t.tagline}`;
export const size = shareCardSize;
export const contentType = "image/png";

export default function Image() {
  return shareCard({ title: site.name, subtitle: t.tagline });
}
