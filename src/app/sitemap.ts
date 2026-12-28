import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { blogPosts } from "@/data/blog";
import { servicePages } from "@/data/allegiant-services";
import { blogPosts as yanaPosts, works } from "@/data/yana";

const ALLEGIANT_HOST = "allegiantappliance.com";
const YANA_HOST = "ysartofsoul.com";

/**
 * Mapa del sitio según el dominio por el que llega la visita: esta aplicación
 * sirve varios sitios y cada uno tiene que listar solo sus propias URL.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = ((await headers()).get("host") ?? "").toLowerCase();

  if (host.endsWith(YANA_HOST)) {
    // En este dominio la raíz sirve /yana, cada obra vive en /obras/<slug> y
    // cada artículo en /blog/<slug>: el prefijo interno no aparece aquí.
    const origin = `https://www.${YANA_HOST}`;
    return [
      { url: origin, changeFrequency: "monthly", priority: 1 },
      ...works.map((work) => ({
        url: `${origin}/obras/${work.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
      ...yanaPosts.map((post) => ({
        url: `${origin}/blog/${post.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ];
  }

  if (!host.endsWith(ALLEGIANT_HOST)) return [];

  const origin = `https://${ALLEGIANT_HOST}`;
  const pair = (en: string, es: string, lastModified?: string) => [
    { url: origin + en, lastModified, alternates: { languages: { en: origin + en, es: origin + es } } },
    { url: origin + es, lastModified, alternates: { languages: { en: origin + en, es: origin + es } } },
  ];

  return [
    ...pair("/allegiant", "/allegiant/es"),
    ...pair("/allegiant/services", "/allegiant/es/services"),
    ...servicePages.flatMap((s) => pair(`/allegiant/services/${s.slug}`, `/allegiant/es/services/${s.slug}`)),
    ...pair("/allegiant/tour", "/allegiant/es/tour"),
    ...pair("/allegiant/about", "/allegiant/es/about"),
    ...pair("/allegiant/tools", "/allegiant/es/tools"),
    ...pair("/allegiant/work", "/allegiant/es/work"),
    ...pair("/allegiant/blog", "/allegiant/es/blog"),
    ...pair("/allegiant/privacy", "/allegiant/es/privacy"),
    ...pair("/allegiant/terms", "/allegiant/es/terms"),
    ...pair("/allegiant/licenses", "/allegiant/es/licenses"),
    ...blogPosts.flatMap((p) =>
      pair(`/allegiant/blog/${p.slug}`, `/allegiant/es/blog/${p.slug}`, p.publishedAt),
    ),
  ];
}
