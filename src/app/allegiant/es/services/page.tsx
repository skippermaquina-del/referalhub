import type { Metadata } from "next";
import { serviceCopy, servicePath } from "@/data/allegiant-services";
import { ServicesIndex } from "@/components/allegiant/ServicePage";

const lang = "es" as const;
const c = serviceCopy[lang];

export const metadata: Metadata = {
  title: `${c.indexTitle} | Allegiant Appliances`,
  description: c.indexIntro,
  alternates: {
    canonical: servicePath(lang),
    languages: { en: servicePath("en"), es: servicePath("es") },
  },
};

export default function Page() {
  return <ServicesIndex lang={lang} />;
}
