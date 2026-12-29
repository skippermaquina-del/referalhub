import Image from "next/image";
import Link from "next/link";
import { EyeOdinCredit } from "@/components/EyeOdinCredit";
import { Artwork } from "@/components/yana/Artwork";
import { Auction } from "@/components/yana/Auction";
import { Avisame } from "@/components/yana/Avisame";
import { Cafecito } from "@/components/yana/Cafecito";
import { CollectionViewer } from "@/components/yana/CollectionViewer";
import { GoldDust } from "@/components/yana/GoldDust";
import { Nav } from "@/components/yana/Nav";
import { GoldLine } from "@/components/yana/GoldLine";
import { Parallax } from "@/components/yana/Parallax";
import { Reveal } from "@/components/yana/Reveal";
import { artist, auction, blogIntro, blogPosts, cafecito, collections, portraitShot, works } from "@/data/yana";

const [featured, ...restWorks] = works;
const auctionWork = works.find((work) => work.slug === auction.work);

/** Etiqueta pequeña en versalitas que abre cada sección, con el trazo
 * dorado en movimiento del isotipo real como firma. */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-block">
      <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-[color:var(--yana-accent-dim)]">
        {children}
      </p>
      <GoldLine className="mt-2 h-3 w-16" />
    </div>
  );
}

/** Botón sólido, la llamada a la acción primaria del sitio. */
function SolidLink({
  href,
  children,
  tone = "ink",
}: {
  href: string;
  children: React.ReactNode;
  /** «paper» es el de encima de una foto: relleno crema y letra navy. Los
   *  otros dos van sobre crema. El botón del hero era `ink` —navy sobre el
   *  cuadro, que también es navy— y desaparecía dentro de la pintura. */
  tone?: "ink" | "accent" | "paper";
}) {
  const relleno = {
    accent: "bg-[color:var(--yana-accent)] text-white",
    ink: "bg-[color:var(--yana-ink)] text-white",
    paper: "bg-[color:var(--yana-paper)] text-[color:var(--yana-ink)] shadow-[0_2px_20px_rgba(15,25,35,0.3)]",
  }[tone];
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center rounded-full px-7 py-3 text-[14px] font-medium uppercase tracking-[0.06em] transition-opacity hover:opacity-85 ${relleno}`}
    >
      {children}
    </a>
  );
}

/** Enlace subrayado en dorado, la llamada a la acción secundaria. */
function GhostLink({
  href,
  children,
  sobreFoto = false,
}: {
  href: string;
  children: React.ReactNode;
  /** Sobre una foto el dorado de texto no sirve: es oscuro a propósito, para
   *  leerse sobre la crema. Ahí va letra blanca y el dorado queda de subrayado. */
  sobreFoto?: boolean;
}) {
  return (
    <a
      href={href}
      className={`border-b border-[color:var(--yana-accent)] pb-0.5 text-[14px] uppercase tracking-[0.06em] transition-opacity hover:opacity-70 ${
        sobreFoto
          ? "text-white [text-shadow:0_1px_10px_rgba(15,25,35,0.55)]"
          : "text-[color:var(--yana-accent-dim)]"
      }`}
    >
      {children}
    </a>
  );
}

const trustIcons: Record<string, React.ReactNode> = {
  "Obra original": (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M4 12 2 6l6 2 4-6 4 6 6-2-2 6" strokeLinejoin="round" />
      <path d="M4 12h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6Z" strokeLinejoin="round" />
    </svg>
  ),
  Firmada: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M3 17c3-1 4-4 5-7 1 4 2 6 4 6s2-3 3-6c1 3 2 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Certificado: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-1.5 6 5-2.5L16 20l-1.5-6" strokeLinejoin="round" />
    </svg>
  ),
  "Embalaje seguro": (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M3 8 12 4l9 4-9 4-9-4Z" strokeLinejoin="round" />
      <path d="M3 8v8l9 4 9-4V8M12 12v8" strokeLinejoin="round" />
    </svg>
  ),
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.7 14.3c-.3.7-1.6 1.4-2.2 1.5-.6.1-1.3.1-2.1-.1-.5-.1-1.1-.3-1.9-.7-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5s.8 2 .9 2.1c.1.2.1.4 0 .6-.1.2-.2.4-.3.5l-.5.6c-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.2 2.4 1.5 2.7 1.7.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1.3.1 1.9.9 2.2 1.1.3.1.5.2.6.3.1.2.1.9-.2 1.6Z" />
    </svg>
  );
}

const SITE = "https://www.ysartofsoul.com";

/**
 * Quién es y dónde está, para Google. Sin esto la ciudad es texto suelto en
 * la página; con esto entra en las búsquedas locales de artistas.
 */
const artistaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: artist.name,
  alternateName: `${artist.name} — ${artist.brand}`,
  jobTitle: artist.role,
  description: artist.metaDescription,
  url: SITE,
  image: `${SITE}/yana/og.jpg`,
  email: `mailto:${artist.email}`,
  telephone: artist.whatsapp,
  sameAs: [artist.instagram],
  knowsLanguage: ["es-AR"],
  address: {
    "@type": "PostalAddress",
    addressLocality: artist.city,
    addressRegion: artist.region,
    addressCountry: "AR",
  },
  homeLocation: {
    "@type": "Place",
    name: `${artist.city}, ${artist.region}, ${artist.country}`,
  },
};

export default function YanaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artistaJsonLd) }}
      />
      <Nav />
      {/* ---------------------------------------------------------- inicio */}
      <section
        id="inicio"
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Parallax strength={0.3} className="absolute inset-x-0 -top-[15%] h-[130%]">
            <Artwork
              subject={featured}
              priority
              sizes="100vw"
              className="h-full w-full"
            />
          </Parallax>
        </div>
        {/* Polvo dorado sobre la obra, por debajo del velo y del texto. */}
        <GoldDust targetId="inicio" />

        {/* Velo oscuro, no claro: el titular va en blanco y la obra de portada
            es luminosa. El degradado anterior se calibró contra el lienzo
            generativo, que era oscuro, y con una foto real borraba el texto. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/90 via-[#0f1923]/45 to-[#0f1923]/15"
        />

        <div className="relative mx-auto w-full max-w-[900px] px-5 pb-24 pt-32 sm:px-6">
          <span className="yana-script block text-[32px] text-white">
            {artist.name}
          </span>
          <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.32em] text-white/80">
            {artist.brand}
          </span>
          <GoldLine className="mt-5 h-4 w-24" />
          <h1
            className="mt-8 font-[family-name:var(--font-yana-serif)] text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white"
          >
            {artist.headline}
          </h1>
          <p className="mt-6 max-w-[46ch] text-[clamp(1rem,1.6vw,1.1875rem)] leading-[1.55] text-white/85">
            {artist.subhead}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <SolidLink href="#obras" tone="paper">
              Ver obras
            </SolidLink>
            <GhostLink href="#contacto" sobreFoto>
              Consultar una obra
            </GhostLink>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- confianza */}
      <section className="border-b border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper-veil)]">
        <div className="mx-auto grid max-w-[1152px] grid-cols-2 gap-y-10 px-5 py-14 sm:px-6 md:grid-cols-4">
          {artist.trust.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 80}
              className="flex flex-col items-center gap-3 text-center"
            >
              <span className="text-[color:var(--yana-accent-dim)]">{trustIcons[item.title]}</span>
              <span>
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[color:var(--yana-ink)]">
                  {item.title}
                </p>
                <p className="mt-1 text-[13px] text-[color:var(--yana-ink-dim)]">{item.detail}</p>
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------- obras */}
      {/* `overflow-x-clip` por la caída: mientras un cuadro está en el aire
          mide un 7% más y va algo inclinado, y una ficha alta cruza el borde
          de la pantalla. Medido en un teléfono de 390 px, el ancho llegaba a
          393 y eso es rebote lateral al desplazarse. Se recorta acá, a lo
          ancho de la pantalla, y no en la lista, para que la sombra del
          cuadro suspendido no quede cortada contra la columna. Va en el
          contenedor y no en achicar el efecto porque el ancho que ocupa
          depende del alto de cada obra: con una más alta que las de hoy,
          volvería a desbordar. */}
      <section id="obras" className="overflow-x-clip bg-[color:var(--yana-paper-veil)]">
        <div className="mx-auto max-w-[1152px] px-5 py-24 sm:px-6 sm:py-32">
          <Reveal className="text-center">
            <Eyebrow>Obras</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-[22ch] font-[family-name:var(--font-yana-serif)] text-[clamp(1.875rem,4.5vw,3rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-[color:var(--yana-ink)]">
              Cada pieza es única y no se repite.
            </h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
              Trabajo en acrílico y óleo sobre lienzo. Todas las obras que ves
              aquí están disponibles.
            </p>
          </Reveal>

          {/* obra destacada */}
          <Reveal className="mt-16">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              {/* La proporción del cuadro, no la del hueco. Antes el marco era
                  4/5 en el celular y 16/11 en pantalla grande, y encima el
                  parallax estiraba la imagen al 120% para tener de dónde
                  moverse: entre las dos cosas, a una obra vertical le cortaban
                  la mitad. A «Hacia el Horizonte» la dejaban sin cabeza y sin
                  pies. Un cuadro se muestra entero o no se muestra. */}
              {/* La obra destacada se posa igual que las de la lista. Va en su
                  propia envoltura porque el `Reveal` de afuera abarca también
                  la columna de texto, y un párrafo que cae inclinado no es un
                  cuadro que se apoya: es un error de maquetación. El radio se
                  repite acá para que la sombra de la caída siga la esquina
                  redondeada en vez de dibujar un rectángulo. */}
              <Reveal className="yana-aterriza rounded-[24px]">
                <div
                  className="relative overflow-hidden rounded-[24px] bg-[color:var(--yana-paper-dim)]"
                  style={{ aspectRatio: `${featured.width ?? 4} / ${featured.height ?? 5}` }}
                >
                  <Artwork
                    subject={featured}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="h-full w-full"
                  />
                </div>
              </Reveal>
              <div>
                <h3 className="font-[family-name:var(--font-yana-serif)] text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-[color:var(--yana-ink)]">
                  {featured.title}
                </h3>
                <p className="yana-script mt-1 text-[22px] text-[color:var(--yana-accent-dim)]">
                  {featured.tagline}
                </p>
                <p className="mt-5 text-[16px] leading-[1.65] text-[color:var(--yana-ink-dim)]">
                  {featured.note}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[color:var(--yana-hairline)] pt-6 text-[14px]">
                  {[
                    { label: "Técnica", value: featured.medium },
                    { label: "Medidas", value: featured.dimensions },
                    { label: "Soporte", value: "Bastidor entelado, listo para colgar" },
                    { label: "Firma", value: artist.name },
                  ].map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[11px] uppercase tracking-[0.16em] text-[color:var(--yana-accent-dim)]">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 font-medium text-[color:var(--yana-ink)]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <p className="text-[14px] text-[color:var(--yana-ink-dim)]">
                    Precio:{" "}
                    <span className="font-[family-name:var(--font-yana-serif)] text-[17px] italic text-[color:var(--yana-ink)]">
                      Consultar
                    </span>
                  </p>
                  <SolidLink href={artist.whatsappLink} tone="accent">
                    Consultar por esta obra
                  </SolidLink>
                </div>
              </div>
            </div>
          </Reveal>

          {/* resto de las obras */}
          {/* En columnas, no en cuadrícula. Con `grid` todas las celdas de una
              fila miden lo mismo y había que recortar cada obra a 4/3 para que
              encajara; los cuadros verticales perdían medio lienzo. Así cada
              ficha mide lo que mide su cuadro y las dos columnas se acomodan
              solas, que es como se veía el sitio anterior. */}
          <ul className="mt-16 gap-6 sm:columns-2">
            {restWorks.map((work, index) => (
              /* `yana-tilt` va en un elemento de adentro, no en el mismo que
                 la aparición. Estaban los dos en el `li`, y las dos reglas
                 animan `transform`: como `.yana-tilt` se declara después en
                 la hoja y pesa lo mismo, le pisaba la transición entera a la
                 aparición. El cuadro no tardaba 0,9 s en aparecer: tardaba
                 0,2 s con una curva de golpe seco. Medido en el navegador,
                 la ficha devolvía duración 0.2s y la curva del tilt, no las
                 suyas. Eso era el salto. Separados, cada uno anima su propio
                 elemento y ninguno pisa al otro. */
              <Reveal
                key={work.slug}
                as="li"
                delay={index * 100}
                className="yana-aterriza mb-6 break-inside-avoid rounded-[20px]"
              >
                <div className="yana-tilt group overflow-hidden rounded-[20px] bg-white">
                  <div
                    className="relative overflow-hidden bg-[color:var(--yana-paper-dim)]"
                    style={{ aspectRatio: `${work.width ?? 4} / ${work.height ?? 3}` }}
                  >
                    <Artwork
                      subject={work}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-6 py-6">
                    <h4 className="font-[family-name:var(--font-yana-serif)] text-[19px] font-semibold tracking-[-0.01em] text-[color:var(--yana-ink)]">
                      <Link
                        href={`/yana/obras/${work.slug}`}
                        className="transition-opacity hover:opacity-70"
                      >
                        {work.title}
                      </Link>
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.5] text-[color:var(--yana-ink-dim)]">
                      {work.note}
                    </p>
                    <p className="mt-3 text-[13px] text-[color:var(--yana-ink-dim)]">
                      {work.medium} · {work.dimensions}
                    </p>
                    <div className="mt-4">
                      <GhostLink href={`/yana/obras/${work.slug}`}>Ver la obra</GhostLink>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------------------------------------- colecciones */}
      <section id="colecciones" className="bg-[color:var(--yana-paper-dim-veil)]">
        <div className="mx-auto max-w-[1152px] px-5 py-24 sm:px-6 sm:py-32">
          <Reveal className="text-center">
            <Eyebrow>Colecciones</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-[20ch] font-[family-name:var(--font-yana-serif)] text-[clamp(1.875rem,4.5vw,3rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-[color:var(--yana-ink)]">
              Cuatro caminos, una misma búsqueda.
            </h2>
          </Reveal>

          <CollectionViewer
            collections={collections}
            works={works}
            whatsappLink={artist.whatsappLink}
          />
        </div>
      </section>

      {/* ------------------------------------------------------------ sobre mí */}
      <section id="sobre-mi" className="bg-[color:var(--yana-paper-veil)]">
        <div className="mx-auto grid max-w-[1152px] items-center gap-12 px-5 py-24 sm:px-6 sm:py-32 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-[24px] bg-[color:var(--yana-paper-dim)]">
              <Parallax strength={0.12} className="absolute inset-x-0 -top-[10%] h-[120%]">
                <Artwork
                  subject={portraitShot}
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="h-full w-full"
                />
              </Parallax>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Eyebrow>La artista</Eyebrow>
            <h2 className="mt-5 font-[family-name:var(--font-yana-serif)] text-[clamp(1.875rem,4vw,2.75rem)] font-semibold tracking-[-0.01em] text-[color:var(--yana-ink)]">
              {artist.name}
            </h2>
            {/* La ciudad, justo bajo el nombre: es lo que le dice a quien lee
                que la obra se puede ver en persona antes de pagarla. */}
            <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.14em] text-[color:var(--yana-accent-dim)]">
              {artist.location}
            </p>
            {artist.bio.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="mt-5 text-[16px] leading-[1.65] text-[color:var(--yana-ink-dim)]"
              >
                {paragraph}
              </p>
            ))}
            <p className="yana-script mt-7 text-[24px] text-[color:var(--yana-accent-dim)]">
              {artist.closing}
            </p>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- proceso */}
      <section
        id="proceso"
        className="border-t border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper-dim-veil)]"
      >
        <div className="mx-auto grid max-w-[1152px] items-center gap-12 px-5 py-24 sm:px-6 sm:py-32 md:grid-cols-2 md:gap-16">
          <Reveal>
            {/* Vertical, grabado con el teléfono en el taller: se le deja su
                proporción 9:16 en vez de recortarlo a apaisado. */}
            <video
              className="mx-auto aspect-[9/16] w-full max-w-[320px] rounded-[24px] bg-black object-cover"
              src="/yana/video/proceso-de-creacion.mp4"
              poster="/yana/video/proceso-de-creacion-poster.jpg"
              controls
              playsInline
              preload="none"
            />
          </Reveal>

          <Reveal delay={120}>
            <Eyebrow>El proceso</Eyebrow>
            <h2 className="mt-5 font-[family-name:var(--font-yana-serif)] text-[clamp(1.875rem,4vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-[color:var(--yana-ink)]">
              Cómo nace una obra.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.65] text-[color:var(--yana-ink-dim)]">
              Treinta segundos en el taller.
            </p>
            <Cafecito note={cafecito.noteProceso} divider={false} />
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------------- blog */}
      <section id="blog" className="border-t border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper-dim-veil)]">
        <div className="mx-auto max-w-[1152px] px-5 py-24 sm:px-6 sm:py-32">
          <Reveal className="text-center">
            <Eyebrow>{blogIntro.eyebrow}</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-[20ch] font-[family-name:var(--font-yana-serif)] text-[clamp(1.875rem,4.5vw,3rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-[color:var(--yana-ink)]">
              {blogIntro.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[44ch] text-[17px] text-[color:var(--yana-ink-dim)]">
              {blogIntro.subtitle}
            </p>
          </Reveal>

          <Reveal delay={90} className="mx-auto mt-10 max-w-[62ch] text-center">
            {blogIntro.lead.map((linea, index) => (
              <p
                key={index}
                className="mt-4 text-[16px] leading-[1.75] text-[color:var(--yana-ink-dim)] first:mt-0"
              >
                {linea}
              </p>
            ))}
          </Reveal>

          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <Reveal
                key={post.slug}
                as="li"
                delay={(index % 3) * 90}
                className="rounded-[20px] border border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper)] transition-colors hover:border-[color:var(--yana-accent)]"
              >
                <Link href={`/yana/blog/${post.slug}`} className="group flex h-full flex-col p-8">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[color:var(--yana-accent-dim)]">
                    {post.eyebrow}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-yana-serif)] text-[21px] font-semibold leading-[1.25] text-[color:var(--yana-ink)]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
                    {post.excerpt}
                  </p>
                  {/* `mt-auto` alinea la llamada abajo: si no, cada tarjeta la
                      pone a distinta altura según el largo del resumen. */}
                  <span className="mt-auto pt-6 inline-block text-[12px] font-medium uppercase tracking-[0.14em] text-[color:var(--yana-ink)] transition-colors group-hover:text-[color:var(--yana-accent-dim)]">
                    Leer el artículo →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------------------------------------------- subasta */}
      {/* Sólo mientras esté abierta. Dejé la edición cerrada a la vista
          pensando que el registro era mejor que un reloj en cero, y era peor:
          una sección entera que anuncia una subasta terminada y una obra que
          «sigue disponible» se lee como que no la compró nadie. Cerrada no
          tiene trabajo que hacer en la página. Para la próxima edición alcanza
          con poner `status` en «abierta» en src/data/yana.ts y vuelve sola,
          con su cuenta atrás y su formulario. */}
      {/* Con una subasta abierta manda la subasta, que ya se explica sola.
          Sin ninguna abierta va esta explicación, que NO es la sección
          cerrada de vuelta: acá no hay cuenta atrás en cero, ni una obra
          anunciada como disponible después de rematarla, que es lo que se
          leía como que no la había querido nadie. Esto mira para adelante y
          no dice si aquella se vendió. Hace falta porque sin ella la palabra
          «subasta» no aparece en ninguna parte de la página, y el bloque de
          avisos de abajo ofrece avisar de algo que nadie contó. */}
      {auctionWork && auction.status === "abierta" ? (
        <Auction auction={auction} work={auctionWork} whatsappLink={artist.whatsappLink} />
      ) : (
        <section
          id="subastas"
          className="border-t border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper-dim-veil)]"
        >
          <div className="mx-auto max-w-[1152px] px-5 pt-20 pb-6 sm:px-6 sm:pt-24 sm:pb-8">
            <Reveal className="text-center">
              <Eyebrow>Subastas</Eyebrow>
              <h2 className="mx-auto mt-5 max-w-[22ch] font-[family-name:var(--font-yana-serif)] text-[clamp(1.625rem,4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-[color:var(--yana-ink)]">
                Cómo funciona una subasta
              </h2>
              <p className="mx-auto mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
                Cada tanto Yana elige una obra y la saca a subasta en vez de
                ponerle precio. La primera edición ya pasó; cuando abra la
                próxima se anuncia con fecha.
              </p>
            </Reveal>

            {/* Sin cifras. Los importes que están en los datos son los de la
                primera edición, y repetirlos acá sería anunciar el precio de
                una subasta que todavía no existe. El resto —una sola obra,
                ofertas por unos días, confirmación en Instagram, cierre en
                vivo, envío a todo el país— sale tal cual de los pasos ya
                escritos para la edición abierta. */}
            <ol className="mx-auto mt-12 grid max-w-[900px] gap-8 text-left sm:grid-cols-3">
              {[
                {
                  titulo: "Sale una obra",
                  detalle:
                    "Una sola, anunciada con fecha de cierre. No hay precio fijo: lo define quien ofrece.",
                },
                {
                  titulo: "Unos días para ofertar",
                  detalle:
                    "Yana confirma cada oferta y publica la más alta en sus historias de Instagram.",
                },
                {
                  titulo: "Cierra en vivo",
                  detalle:
                    "Gana la oferta más alta. Pago dentro de las 48 horas y envío a todo el país.",
                },
              ].map((paso, i) => (
                <Reveal key={paso.titulo} as="li" delay={i * 90}>
                  <span className="font-[family-name:var(--font-yana-serif)] text-[28px] leading-none text-[color:var(--yana-accent-dim)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.01em] text-[color:var(--yana-ink)]">
                    {paso.titulo}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[color:var(--yana-ink-dim)]">
                    {paso.detalle}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* -------------------------------------------------------------- avisame */}
      {/* Va justo donde estaba la subasta. Casi nadie compra un cuadro la
          primera vez que entra, y hasta acá el que miraba y no escribía se
          iba sin dejar rastro: la única forma de volver a alcanzarlo era que
          se acordara solo. La subasta pasada cerró sin ofertas y no hay modo
          de saber si fue por el precio o porque no se enteró nadie, porque no
          había a quién avisarle. Esto empieza a construir esa lista desde
          hoy, para que la próxima no arranque de cero. */}
      <section
        id="avisame"
        className="border-t border-[color:var(--yana-hairline)] bg-[color:var(--yana-paper-dim-veil)]"
      >
        <div className="mx-auto max-w-[1152px] px-5 py-20 text-center sm:px-6 sm:py-24">
          <Reveal>
            <Eyebrow>Avisos</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-[20ch] font-[family-name:var(--font-yana-serif)] text-[clamp(1.625rem,4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-[color:var(--yana-ink)]">
              ¿Querés que te avise?
            </h2>
            {/* Corto a propósito: lo que es una subasta ya lo explica el
                bloque de acá arriba, sea la subasta abierta o la explicación
                que la reemplaza cuando no hay ninguna. Este párrafo sólo tiene
                que decir por qué conviene enterarse y pedir el contacto.
                Decirlo otra vez entero era hacer leer dos veces lo mismo. */}
            <p className="mx-auto mt-5 max-w-[48ch] text-[16px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
              Si no estás mirando la página justo esos días, te la perdés.
              Dejame por dónde encontrarte y te escribo cuando abra la próxima,
              o cuando termine una obra nueva.
            </p>
            <Avisame origen="home" />
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- contacto */}
      <section
        id="contacto"
        className="bg-gradient-to-br from-[color:var(--yana-navy)] to-[color:var(--yana-navy-deep)] py-24 text-center sm:py-32"
      >
        <Reveal className="mx-auto max-w-[720px] px-5 sm:px-6">
          {/* Una cara antes de pedirle a alguien que escriba. El bloque era
              texto solo sobre navy, y lo que se está pidiendo acá es que una
              persona le hable a otra. */}
          <Image
            src="/yana/yana-retrato.jpg"
            alt={artist.name}
            width={520}
            height={520}
            className="mx-auto mb-8 h-28 w-28 rounded-full object-cover ring-1 ring-[color:var(--yana-accent)]/45 sm:h-32 sm:w-32"
          />
          <Eyebrow>Contacto</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-[18ch] font-[family-name:var(--font-yana-serif)] text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-white">
            ¿Te gustó una obra? Escribime.
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.6] text-[color:var(--yana-navy-ink)]">
            Contame qué obra te interesa y en qué espacio la imaginás. Te
            respondo a la brevedad.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a
              href={artist.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--yana-accent)] px-7 py-3 text-[14px] font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85"
            >
              <WhatsAppIcon />
              Escribime por WhatsApp
            </a>
            <a
              href={artist.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-white/40 pb-0.5 text-[14px] text-white/85 transition-opacity hover:opacity-70"
            >
              {artist.instagramHandle}
            </a>
          </div>
          <p className="mt-6 text-[14px] text-[color:var(--yana-navy-ink-dim)]">
            {artist.whatsapp} · {artist.email}
          </p>
        </Reveal>

        {/* franja de condiciones */}
        <div className="mx-auto mt-20 grid max-w-[1152px] grid-cols-1 gap-y-8 border-t border-white/10 px-5 pt-12 sm:grid-cols-3 sm:px-6">
          {artist.footerTrust.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[color:var(--yana-accent-dim)]">
                {item.title}
              </p>
              <p className="mt-2 text-[14px] text-[color:var(--yana-navy-ink)]">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------- pie */}
      <footer className="bg-[color:var(--yana-navy-deep)] py-14 text-center">
        {/* Sin placa, igual que arriba: sobre el navy del pie el sello se
            pinta en blanco. La placa de crema se veía como un recorte pegado
            encima, y además llevaba el archivo recortado, con la Y y la S
            cortadas contra el borde. */}
        <Image
          src="/yana/logo-wordmark.png"
          alt={`${artist.name} — ${artist.brand}`}
          width={1016}
          height={550}
          className="yana-wordmark-claro mx-auto h-16 w-auto"
        />
        <p className="mt-7 text-[12px] uppercase tracking-[0.18em] text-[color:var(--yana-navy-ink-dim)]">
          {artist.city}, {artist.region}, {artist.country}
        </p>
        <p className="mx-auto mt-4 max-w-[46ch] px-5 text-[12px] leading-[1.6] text-[color:var(--yana-navy-ink-dim)]">
          © {new Date().getFullYear()} {artist.name}. Todas las obras y sus
          imágenes son propiedad de la artista.
        </p>
        {/* Firma del estudio, discreta: el pie es de la artista. */}
        <EyeOdinCredit className="yana-eyeodin mt-6" />
      </footer>
    </main>
  );
}
