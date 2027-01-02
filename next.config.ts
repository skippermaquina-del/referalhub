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
  images: {
    /* Next sirve sólo WebP si no se le dice otra cosa, y su documentación
       recomienda justamente eso: AVIF comprime un 20% mejor pero tarda un 50%
       más en codificar. Medido sobre los cuadros de Yana el ahorro es menor,
       un 11% de media y muy desigual (del 3% al 24% según la obra), así que
       por tamaño solo no valdría el cambio.
       Lo que lo decide es la fidelidad. Comparando cada versión contra el
       archivo original, AVIF no sólo pesa menos: se parece más. En «Entre mar
       y arena» 38,43 dB contra 36,55; en «Marea dorada» 39,10 contra 37,88;
       en «El guardián de la noche» 41,34 contra 39,80. Entre 1,2 y 1,9 dB más
       cerca del original pesando menos, a la misma calidad nominal. En un
       sitio donde lo que se vende es el cuadro, eso no es un intercambio.
       WebP queda detrás para los navegadores sin AVIF; Next elige por la
       cabecera `Accept` y Vercel la reenvía. El coste es que cada imagen se
       guarda en dos formatos y la primera petición de cada una es más lenta;
       a partir de ahí va de la caché. */
    formats: ["image/avif", "image/webp"],
  },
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
