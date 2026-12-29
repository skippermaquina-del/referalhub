"use client";

/**
 * Visor de colección.
 *
 * Recupera el lightbox del sitio original: al tocar una colección se abre un
 * panel que recorre sus obras sin cambiar de página — flechas, miniaturas,
 * teclado (←/→/Esc) y deslizamiento en móvil. Cada obra enlaza además a su
 * ficha completa (`/yana/obras/<slug>`), así el visor es el atajo y la ficha
 * el destino.
 */

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Artwork } from "@/components/yana/Artwork";
import { Parallax } from "@/components/yana/Parallax";
import { Reveal } from "@/components/yana/Reveal";
import type { Artwork as Obra, Collection } from "@/data/yana";

type Props = {
  collections: Collection[];
  works: Obra[];
  /** Base del enlace de WhatsApp, sin parámetros. */
  whatsappLink: string;
};

/** Mensaje ya redactado: distinto si la obra está vendida. */
function consulta(base: string, work: Obra) {
  const texto = work.available
    ? `Hola Yana, me interesa la obra «${work.title}». ¿Podrías contarme más?`
    : `Hola Yana, vi la obra «${work.title}». ¿Podrías pintarme una obra inspirada en ella?`;
  return `${base}?text=${encodeURIComponent(texto)}`;
}

export function CollectionViewer({ collections, works, whatsappLink }: Props) {
  /** Colección abierta, o `null` si el visor está cerrado. */
  const [open, setOpen] = useState<string | null>(null);
  const [index, setIndex] = useState(0);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  /** Elemento que tenía el foco antes de abrir, para devolvérselo al cerrar. */
  const lastFocused = useRef<HTMLElement | null>(null);

  const porColeccion = useMemo(() => {
    const mapa = new Map<string, Obra[]>();
    for (const work of works) {
      const lista = mapa.get(work.collection);
      if (lista) lista.push(work);
      else mapa.set(work.collection, [work]);
    }
    return mapa;
  }, [works]);

  const items = open ? (porColeccion.get(open) ?? []) : [];
  const current = items[index];
  const varias = items.length > 1;

  const abrir = useCallback(
    (slug: string) => {
      if (!(porColeccion.get(slug) ?? []).length) return;
      lastFocused.current = document.activeElement as HTMLElement | null;
      setIndex(0);
      setOpen(slug);
    },
    [porColeccion],
  );

  const cerrar = useCallback(() => {
    setOpen(null);
    lastFocused.current?.focus?.();
  }, []);

  const siguiente = useCallback(() => {
    setIndex((i) => (items.length ? (i + 1) % items.length : 0));
  }, [items.length]);

  const anterior = useCallback(() => {
    setIndex((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
  }, [items.length]);

  // Teclado, bloqueo del scroll de fondo y foco inicial, sólo mientras está abierto.
  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();
    document.body.classList.add("yana-visor-abierto");

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        cerrar();
        return;
      }
      if (event.key === "ArrowRight") siguiente();
      if (event.key === "ArrowLeft") anterior();
      if (event.key !== "Tab") return;

      // Atrapa el tabulador dentro del panel: un modal no debe dejar
      // al teclado volver a la página de atrás.
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const primero = focusables[0];
      const ultimo = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === primero) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault();
        primero.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("yana-visor-abierto");
    };
  }, [open, cerrar, siguiente, anterior]);

  // Mantiene a la vista la miniatura activa.
  useEffect(() => {
    if (!open) return;
    const activa = thumbsRef.current?.children[index] as HTMLElement | undefined;
    activa?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [open, index]);

  const touchStartX = useRef<number | null>(null);

  return (
    <>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {collections.map((entry, i) => {
          const cuantas = (porColeccion.get(entry.slug) ?? []).length;
          return (
            <Reveal
              key={entry.slug}
              as="article"
              delay={i * 100}
              className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-black"
            >
              <Parallax strength={0.1} className="absolute inset-x-0 -top-[8%] h-[116%]">
                <Artwork
                  subject={entry}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full"
                />
              </Parallax>
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <div className="relative flex h-full flex-col justify-end p-7">
                <h3 className="font-[family-name:var(--font-yana-serif)] text-[26px] font-semibold text-white">
                  {entry.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-white/75">{entry.description}</p>
                {cuantas > 0 && (
                  <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--yana-accent-dim)]">
                    Ver {cuantas} {cuantas === 1 ? "obra" : "obras"}
                  </p>
                )}
              </div>
              {cuantas > 0 && (
                <button
                  type="button"
                  onClick={() => abrir(entry.slug)}
                  className="absolute inset-0 cursor-pointer rounded-[24px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--yana-gold)]"
                >
                  <span className="sr-only">
                    Ver la colección {entry.title}, {cuantas}{" "}
                    {cuantas === 1 ? "obra" : "obras"}
                  </span>
                </button>
              )}
            </Reveal>
          );
        })}
      </div>

      {open && current && (
        <div
          className="yana-visor"
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const dx = event.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 50) (dx > 0 ? anterior : siguiente)();
            touchStartX.current = null;
          }}
        >
          <button
            type="button"
            aria-label="Cerrar"
            tabIndex={-1}
            className="yana-visor-fondo"
            onClick={cerrar}
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Colección ${collections.find((c) => c.slug === open)?.title ?? ""}`}
            className="yana-visor-panel"
          >
            <button
              ref={closeRef}
              type="button"
              className="yana-visor-cerrar"
              aria-label="Cerrar"
              onClick={cerrar}
            >
              ✕
            </button>

            <div className="yana-visor-escena">
              {varias && (
                <button
                  type="button"
                  className="yana-visor-flecha yana-visor-anterior"
                  aria-label="Obra anterior"
                  onClick={anterior}
                >
                  ‹
                </button>
              )}
              <div className="yana-visor-marco">
                {current.image && current.width && current.height ? (
                  <Image
                    key={current.slug}
                    src={current.image}
                    alt={`${current.title} — obra de Yana Samsonova`}
                    width={current.width}
                    height={current.height}
                    sizes="(min-width: 768px) 56vw, 100vw"
                  />
                ) : (
                  <Artwork subject={current} sizes="(min-width: 768px) 56vw, 100vw" />
                )}
              </div>
              {varias && (
                <button
                  type="button"
                  className="yana-visor-flecha yana-visor-siguiente"
                  aria-label="Obra siguiente"
                  onClick={siguiente}
                >
                  ›
                </button>
              )}
            </div>

            <div className="yana-visor-lado">
              <div className="yana-visor-texto">
                <p className="yana-visor-coleccion">
                  {collections.find((c) => c.slug === open)?.title}
                </p>
                <h3 className="yana-visor-titulo font-[family-name:var(--font-yana-serif)]">
                  {current.title}
                </h3>
                <p className="yana-visor-nota">{current.note}</p>
                <p className="yana-visor-ficha">
                  {current.medium} — {current.dimensions}
                </p>

                {current.status && (
                  <span className="yana-visor-estado">{current.status}</span>
                )}

                <div className="yana-visor-acciones">
                  <a
                    className="yana-visor-cta"
                    href={consulta(whatsappLink, current)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {current.cta ?? "Consultar por esta obra"}
                  </a>
                  <Link
                    className="yana-visor-ficha-link"
                    href={`/yana/obras/${current.slug}`}
                    onClick={cerrar}
                  >
                    Ver la ficha completa
                  </Link>
                </div>

                {varias && (
                  <p className="yana-visor-contador">
                    {index + 1} / {items.length}
                  </p>
                )}
              </div>

              {varias && (
                <div ref={thumbsRef} className="yana-visor-miniaturas">
                  {items.map((work, i) => (
                    <button
                      key={work.slug}
                      type="button"
                      className="yana-visor-miniatura"
                      data-active={i === index ? "true" : "false"}
                      aria-label={work.title}
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => setIndex(i)}
                    >
                      {work.image ? (
                        <Image src={work.image} alt="" width={104} height={104} />
                      ) : (
                        <Artwork subject={work} sizes="52px" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
