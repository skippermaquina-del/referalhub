import type { Metadata } from "next";
import { LegalPage } from "@/components/allegiant/LegalPage";
import { licenses } from "@/data/allegiant-legal";

export const metadata: Metadata = {
  title: `${licenses.es.title} — Allegiant Appliances`,
  description: licenses.es.intro,
  alternates: {
    canonical: "/allegiant/es/licenses",
    languages: { en: "/allegiant/licenses", es: "/allegiant/es/licenses" },
  },
};

export default function Page() {
  return <LegalPage lang="es" kind="licenses" />;
}
