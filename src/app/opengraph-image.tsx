import { site } from "@/data/site";
import { shareCard, shareCardSize } from "@/lib/share-card";

export const alt = `${site.name}: ${site.tagline}`;
export const size = shareCardSize;
export const contentType = "image/png";

export default function Image() {
  return shareCard({ title: site.name, subtitle: site.tagline });
}
