import { site } from "@/data/site";
import { shareCard, shareCardSize } from "@/lib/share-card";

export const alt = `Quantas vezes eu já falhei, por ${site.name}`;
export const size = shareCardSize;
export const contentType = "image/png";

export default function Image() {
  return shareCard({
    title: "Quantas vezes eu já falhei",
    subtitle: `Todos os projetos de ${site.name}`,
    path: "/projetos",
  });
}
