import type { NextConfig } from "next";

/** Dominios propios de Allegiant Appliances Inc. */
const ALLEGIANT_PRIMARY = "allegiantappliance.com";
const ALLEGIANT_ALIASES = [
  "www.allegiantappliance.com",
  "allegiantappliance.us",
  "www.allegiantappliance.us",
];

/**
 * Dominio propio de Yana Samsonova — Art & Soul.
 * El canónico es `www`, como ya estaba configurado en Vercel antes de esto:
 * invertirlo rompería las URL que ya están indexadas.
 */
const YANA_PRIMARY = "www.ysartofsoul.com";
const YANA_ALIASES = ["ysartofsoul.com"];

/** Cada alias lleva a su dominio principal, conservando la ruta. */
function canonicalHost(aliases: string[], primary: string) {
  return aliases.map((host) => ({
    source: "/:path*",
    has: [{ type: "host" as const, value: host }],
    destination: `https://${primary}/:path*`,
    permanent: true,
  }));
}

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...canonicalHost(ALLEGIANT_ALIASES, ALLEGIANT_PRIMARY),
      ...canonicalHost(YANA_ALIASES, YANA_PRIMARY),
    ];
  },
  async rewrites() {
    // En el dominio de Allegiant, la raíz sirve el sitio de /allegiant.
    const has = [{ type: "host" as const, value: ALLEGIANT_PRIMARY }];
    return {
      beforeFiles: [
        { source: "/", has, destination: "/allegiant" },
        { source: "/es", has, destination: "/allegiant/es" },
        { source: "/tour", has, destination: "/allegiant/tour" },
        { source: "/es/tour", has, destination: "/allegiant/es/tour" },
        { source: "/tools", has, destination: "/allegiant/tools" },
        { source: "/es/tools", has, destination: "/allegiant/es/tools" },
        { source: "/work", has, destination: "/allegiant/work" },
        { source: "/es/work", has, destination: "/allegiant/es/work" },
        // Política y términos de Allegiant (sin esto, /privacy mostraría la de otro sitio de esta app).
        { source: "/privacy", has, destination: "/allegiant/privacy" },
        { source: "/terms", has, destination: "/allegiant/terms" },
        { source: "/es/privacy", has, destination: "/allegiant/es/privacy" },
        { source: "/es/terms", has, destination: "/allegiant/es/terms" },
        { source: "/licenses", has, destination: "/allegiant/licenses" },
        { source: "/es/licenses", has, destination: "/allegiant/es/licenses" },

        // En el dominio de Yana, la raíz sirve su página de /yana.
        {
          source: "/",
          has: [{ type: "host" as const, value: YANA_PRIMARY }],
          destination: "/yana",
        },
        // Y cada obra tiene su propia URL, sin el prefijo /yana a la vista.
        {
          source: "/obras/:slug",
          has: [{ type: "host" as const, value: YANA_PRIMARY }],
          destination: "/yana/obras/:slug",
        },
        // Lo mismo para cada artículo del blog.
        {
          source: "/blog/:slug",
          has: [{ type: "host" as const, value: YANA_PRIMARY }],
          destination: "/yana/blog/:slug",
        },
      ],
    };
  },
};

export default nextConfig;
