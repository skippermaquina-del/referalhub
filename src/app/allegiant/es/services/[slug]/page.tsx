import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { business } from "@/data/allegiant";
import { findService, serviceCopy, servicePages, servicePath } from "@/data/allegiant-services";
import { ServicePage } from "@/components/allegiant/ServicePage";

const lang = "es" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};
  const c = serviceCopy[lang];
  const title = `${c.repairIn(service.title[lang])} | Allegiant Appliances`;
  const description = c.metaDescription(service.title[lang], business.diagnosticFee);
  return {
    title,
    description,
    alternates: {
      canonical: servicePath(lang, slug),
      languages: { en: servicePath("en", slug), es: servicePath("es", slug) },
    },
    openGraph: { title, description, type: "website", images: [{ url: "/allegiant/opengraph-image.jpg", width: 1200, height: 630, alt: "Allegiant Appliances — appliance repair in Los Angeles" }], locale: "es_US" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  return <ServicePage lang={lang} service={service} />;
}
