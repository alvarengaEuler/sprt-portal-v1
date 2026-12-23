import { ProjectsPage } from "@/components/projects-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("projects", "en");

export default function Page() {
  return <ProjectsPage locale="en" />;
}
