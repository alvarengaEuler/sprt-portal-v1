import { HomePage } from "@/components/home-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("home", "pt");

export default function Page() {
  return <HomePage locale="pt" />;
}
