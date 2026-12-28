import type { Metadata } from "next";
import { LegalPage } from "@/components/allegiant/LegalPage";
import { licenses } from "@/data/allegiant-legal";

export const metadata: Metadata = {
  title: `${licenses.en.title} — Allegiant Appliances`,
  description: licenses.en.intro,
  alternates: {
    canonical: "/allegiant/licenses",
    languages: { en: "/allegiant/licenses", es: "/allegiant/es/licenses" },
  },
};

export default function Page() {
  return <LegalPage lang="en" kind="licenses" />;
}
