import type { MetadataRoute } from "next";
import { headers } from "next/headers";

const ALLEGIANT_HOST = "allegiantappliance.com";
const YANA_HOST = "ysartofsoul.com";

/** Cada dominio anuncia su propio mapa del sitio. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = ((await headers()).get("host") ?? "").toLowerCase();

  if (host.endsWith(YANA_HOST)) {
    return {
      rules: { userAgent: "*", allow: "/" },
      sitemap: `https://www.${YANA_HOST}/sitemap.xml`,
    };
  }

  if (!host.endsWith(ALLEGIANT_HOST)) {
    return { rules: { userAgent: "*", allow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/allegiant/admin", "/api/"] },
    sitemap: `https://${ALLEGIANT_HOST}/sitemap.xml`,
  };
}
