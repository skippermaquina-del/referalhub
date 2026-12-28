import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EyeOdinCredit } from "@/components/EyeOdinCredit";
import { GoldLine } from "@/components/yana/GoldLine";
import { Reveal } from "@/components/yana/Reveal";
import { artist, works } from "@/data/yana";

const SITE = "https://www.ysartofsoul.com";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

function find(slug: string) {
  return works.find((work) => work.slug === slug);
}

/** Enlace de consulta con la obra ya nombrada en el mensaje. */
function consulta(title: string) {
  const texto = `Hola Yana, me interesa la obra «${title}». ¿Podrías contarme más?`;
  return `${artist.whatsappLink}?text=${encodeURIComponent(texto)}`;
}

export async function generateMetadata(
  props: PageProps<"/yana/obras/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const work = find(slug);
  if (!work) return {};

  const description = `${work.note} ${work.medium} · ${work.dimensions}.`;
  const url = `${SITE}/obras/${work.slug}`;

  return {
    title: `${work.title} — ${artist.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${work.title} — ${artist.name}`,
      description,
      url,
      type: "article",
      locale: "es_AR",
      // La obra misma es la imagen de enlace: es el motivo de estas páginas.
      images: work.image
        ? [{ url: work.image, width: work.width, height: work.height, alt: work.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${work.title} — ${artist.name}`,
      description,
      images: work.image ? [work.image] : undefined,
    },
  };
}

export default async function ObraPage(props: PageProps<"/yana/obras/[slug]">) {
  const { slug } = await props.params;
  const work = find(slug);
  if (!work) notFound();

  const otras = works.filter((w) => w.slug !== work.slug).slice(0, 4);
  const disponible = work.available;

  /** Ficha legible por buscadores. Sin esto, para Google esta página es texto suelto. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: work.title,
    description: work.note,
    artform: "Pintura",
    artMedium: work.medium,
    // Sin `width`: ahí iba la medida entera («60 × 80 cm»), y ese campo espera
    // un solo número. Separarlo en width y height pide saber cuál de los dos
    // es el alto, y las fichas no se ponen de acuerdo: comparadas con las
    // fotos, la mayoría se lee «ancho × alto» y tres al revés. Antes que
    // publicar una medida equivocada, no se publica ninguna; la medida
    // legible sigue en la ficha, que es donde la lee quien compra.
    url: `${SITE}/obras/${work.slug}`,
    ...(work.image ? { image: `${SITE}${work.image}` } : {}),
    creator: {
      "@type": "Person",
      name: artist.name,
      url: SITE,
      sameAs: [artist.instagram],
    },
    ...(disponible
      ? {
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            availabilityStarts: undefined,
            url: `${SITE}/obras/${work.slug}`,
          },
        }
      : {}),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Cabecera propia: el menú de la portada son anclas y no sirven aquí. */}
      <header className="border-b border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper-veil)]">
        <div className="mx-auto flex h-16 max-w-[1152px] items-center justify-between px-5 sm:px-6">
          <Link href="/yana" className="transition-opacity hover:opacity-70">
            <Image
              src="/yana/logo-wordmark-transparent.png"
              alt={`${artist.name} — ${artist.brand}`}
              width={900}
              height={330}
              className="h-8 w-auto sm:h-9"
            />
          </Link>
          <Link
            href="/yana#obras"
            className="text-[13px] uppercase tracking-[0.08em] text-[color:var(--yana-ink-dim)] transition-colors hover:text-[color:var(--yana-ink)]"
          >
            ← Volver a las obras
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-[1152px] px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <Reveal>
            {/* Sin recortes: la obra se muestra con su proporción real. */}
            {work.image && work.width && work.height ? (
              <Image
                src={work.image}
                alt={`${work.title} — obra de ${artist.name}`}
                width={work.width}
                height={work.height}
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className="h-auto w-full rounded-[20px] bg-[color:var(--yana-paper-dim)]"
              />
            ) : null}
          </Reveal>

          <Reveal delay={120}>
            <div className="lg:sticky lg:top-10">
              {work.status ? (
                <span className="inline-block rounded-full border border-[color:var(--yana-hairline)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--yana-ink-dim)]">
                  {work.status}
                </span>
              ) : null}

              <h1 className="mt-4 font-[family-name:var(--font-yana-serif)] text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.12] tracking-[-0.01em] text-[color:var(--yana-ink)]">
                {work.title}
              </h1>

              {work.tagline ? (
                <p className="yana-script mt-2 text-[26px] text-[color:var(--yana-accent-dim)]">
                  {work.tagline}
                </p>
              ) : null}

              <GoldLine className="mt-6 h-4 w-24" />

              <p className="mt-6 text-[17px] leading-[1.7] text-[color:var(--yana-ink-dim)]">
                {work.note}
              </p>

              <dl className="mt-8 border-t border-[color:var(--yana-hairline)]">
                {[
                  { label: "Técnica", value: work.medium },
                  { label: "Medidas", value: work.dimensions },
                  { label: "Soporte", value: "Bastidor entelado, listo para colgar" },
                  { label: "Firma", value: artist.name },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[color:var(--yana-hairline)] py-3.5"
                  >
                    <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--yana-accent-dim)]">
                      {row.label}
                    </dt>
                    <dd className="text-[15px] text-[color:var(--yana-ink)]">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <span className="text-[15px] text-[color:var(--yana-ink-dim)]">Precio</span>
                <span className="yana-script text-[26px] text-[color:var(--yana-ink)]">
                  Consultar
                </span>
              </div>

              <a
                href={consulta(work.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-[color:var(--yana-accent)] px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85"
              >
                {disponible ? "Consultar por esta obra" : "Encargar una obra inspirada en esta"}
              </a>

              <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[color:var(--yana-hairline)] pt-8">
                {artist.trust.map((item) => (
                  <li key={item.title}>
                    <p className="text-[14px] font-medium text-[color:var(--yana-ink)]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[color:var(--yana-ink-dim)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Otras obras */}
        <section className="mt-24 border-t border-[color:var(--yana-hairline)] pt-14">
          <h2 className="font-[family-name:var(--font-yana-serif)] text-[26px] font-semibold text-[color:var(--yana-ink)]">
            Otras obras
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {otras.map((other) => (
              <li key={other.slug}>
                <Link href={`/yana/obras/${other.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-[14px] bg-[color:var(--yana-paper-dim)]">
                    {other.image ? (
                      <Image
                        src={other.image}
                        alt={other.title}
                        fill
                        sizes="(min-width: 640px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </div>
                  <p className="mt-3 text-[14px] text-[color:var(--yana-ink)]">{other.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <footer className="border-t border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper-dim-veil)]">
        <div className="mx-auto flex max-w-[1152px] flex-col items-center gap-4 px-5 py-12 text-center sm:px-6">
          <Link href="/yana" className="transition-opacity hover:opacity-70">
            <Image
              src="/yana/logo-wordmark-transparent.png"
              alt={`${artist.name} — ${artist.brand}`}
              width={900}
              height={330}
              className="h-8 w-auto"
            />
          </Link>
          <p className="text-[12px] text-[color:var(--yana-ink-dim)]">
            © {new Date().getFullYear()} {artist.name}. Todas las obras y sus imágenes son
            propiedad de la artista.
          </p>
          <EyeOdinCredit className="yana-eyeodin" />
        </div>
      </footer>
    </main>
  );
}
