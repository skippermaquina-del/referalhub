import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EyeOdinCredit } from "@/components/EyeOdinCredit";
import { Cafecito } from "@/components/yana/Cafecito";
import { GoldLine } from "@/components/yana/GoldLine";
import { Reveal } from "@/components/yana/Reveal";
import { artist, blogPosts, cafecito, works } from "@/data/yana";

const SITE = "https://www.ysartofsoul.com";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

function find(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export async function generateMetadata(
  props: PageProps<"/yana/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = find(slug);
  if (!post) return {};

  const url = `${SITE}/blog/${post.slug}`;
  const work = post.work ? works.find((w) => w.slug === post.work) : undefined;
  const imagen = work?.image ?? "/yana/og.jpg";

  return {
    title: `${post.title} — ${artist.name}`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} — ${artist.name}`,
      description: post.excerpt,
      url,
      type: "article",
      locale: "es_AR",
      images: [{ url: imagen, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — ${artist.name}`,
      description: post.excerpt,
      images: [imagen],
    },
  };
}

export default async function ArticuloPage(props: PageProps<"/yana/blog/[slug]">) {
  const { slug } = await props.params;
  const post = find(slug);
  if (!post) notFound();

  const work = post.work ? works.find((w) => w.slug === post.work) : undefined;
  const otros = blogPosts.filter((other) => other.slug !== post.slug).slice(0, 3);

  /** Sin esto el artículo es texto suelto para los buscadores. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    inLanguage: "es-AR",
    url: `${SITE}/blog/${post.slug}`,
    ...(work?.image ? { image: `${SITE}${work.image}` } : {}),
    author: {
      "@type": "Person",
      name: artist.name,
      url: SITE,
      sameAs: [artist.instagram],
    },
    publisher: { "@type": "Person", name: artist.name, url: SITE },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Cabecera propia: el menú de la portada son anclas y aquí no llevan a ningún lado. */}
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
            href="/yana#blog"
            className="text-[13px] uppercase tracking-[0.08em] text-[color:var(--yana-ink-dim)] transition-colors hover:text-[color:var(--yana-ink)]"
          >
            ← Volver al blog
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-[720px] px-5 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-[color:var(--yana-accent-dim)]">
            {post.eyebrow}
          </p>
          <GoldLine className="mt-2 h-3 w-16" />
          <h1 className="mt-6 font-[family-name:var(--font-yana-serif)] text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.12] tracking-[-0.01em] text-[color:var(--yana-ink)]">
            {post.title}
          </h1>
          <p className="mt-5 text-[18px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
            {post.excerpt}
          </p>
        </Reveal>

        {work?.image && work.width && work.height && (
          <Reveal delay={90}>
            <figure className="mt-10">
              <Image
                src={work.image}
                alt={`${work.title} — obra de ${artist.name}`}
                width={work.width}
                height={work.height}
                sizes="(min-width: 768px) 720px, 100vw"
                className="h-auto w-full rounded-[18px]"
              />
              <figcaption className="mt-3 text-[13px] text-[color:var(--yana-ink-dim)]">
                <Link
                  href={`/yana/obras/${work.slug}`}
                  className="underline decoration-[color:var(--yana-accent)] underline-offset-4 transition-colors hover:text-[color:var(--yana-ink)]"
                >
                  {work.title}
                </Link>
                {" · "}
                {work.medium} · {work.dimensions}
                {work.status ? ` · ${work.status}` : ""}
              </figcaption>
            </figure>
          </Reveal>
        )}

        <Reveal delay={120} className="mt-12">
          {post.body.map((block, i) => {
            if (block.kind === "subtitulo") {
              return (
                <h2
                  key={i}
                  className="mt-10 font-[family-name:var(--font-yana-serif)] text-[22px] font-semibold text-[color:var(--yana-ink)] first:mt-0"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.kind === "lista") {
              return (
                <ul key={i} className="mt-5 space-y-2">
                  {block.items.map((item, j) => (
                    <li
                      key={j}
                      className="relative pl-5 text-[17px] leading-[1.75] text-[color:var(--yana-ink-dim)] before:absolute before:left-0 before:top-[0.7em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-[color:var(--yana-accent)]"
                    >
                      {item.term && (
                        <strong className="font-medium text-[color:var(--yana-ink)]">
                          {item.term}:{" "}
                        </strong>
                      )}
                      {item.text}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p
                key={i}
                className="mt-5 text-[17px] leading-[1.8] text-[color:var(--yana-ink-dim)] first:mt-0"
              >
                {block.text}
              </p>
            );
          })}

          {post.link && (
            <p className="mt-10">
              <Link
                href={post.link.href}
                target={post.link.href.startsWith("http") ? "_blank" : undefined}
                rel={post.link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center rounded-full bg-[color:var(--yana-ink)] px-7 py-3 text-[14px] font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85"
              >
                {post.link.text}
              </Link>
            </p>
          )}

          <Cafecito note={cafecito.noteBlog} />
        </Reveal>

        <section className="mt-20 border-t border-[color:var(--yana-hairline)] pt-12">
          <h2 className="font-[family-name:var(--font-yana-serif)] text-[24px] font-semibold text-[color:var(--yana-ink)]">
            Seguir leyendo
          </h2>
          <ul className="mt-7 space-y-5">
            {otros.map((other) => (
              <li key={other.slug}>
                <Link href={`/yana/blog/${other.slug}`} className="group block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[color:var(--yana-accent-dim)]">
                    {other.eyebrow}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-yana-serif)] text-[19px] font-semibold text-[color:var(--yana-ink)] transition-colors group-hover:text-[color:var(--yana-accent-dim)]">
                    {other.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
                    {other.excerpt}
                  </p>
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
