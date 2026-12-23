import type { Metadata } from "next";
import { RootDocument } from "@/components/root-document";
import { baseUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Área privada | Euler Alvarenga",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="pt">{children}</RootDocument>;
}
