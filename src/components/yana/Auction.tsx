"use client";

/**
 * Sección de subasta.
 *
 * Dos estados, y la diferencia importa: mientras está abierta muestra cuenta
 * atrás, importes y el botón para ofertar por WhatsApp; una vez cerrada, nada
 * de eso. Un reloj en cero y un formulario que no lleva a ningún lado es lo
 * que hace que un sitio parezca abandonado, así que en ese caso sólo queda el
 * registro de la edición y el camino a la obra.
 */

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState, useSyncExternalStore } from "react";
import type { Artwork } from "@/data/yana";

type Datos = {
  status: "abierta" | "finalizada";
  edition: string;
  closesAt: string;
  openingBid: string;
  minIncrement: string;
  lead: string;
  closedNote: string;
  steps: { title: string; detail: string }[];
};

type Props = {
  auction: Datos;
  work: Artwork;
  whatsappLink: string;
};

/**
 * Segundo actual, o `null` en el servidor y en el primer dibujo del cliente.
 * Así no hay diferencia entre lo que sirve el servidor y lo que monta el
 * navegador, que es de donde salen los avisos de hidratación.
 */
function useSegundo(activo: boolean) {
  return useSyncExternalStore(
    (avisar) => {
      if (!activo) return () => {};
      const id = setInterval(avisar, 1000);
      return () => clearInterval(id);
    },
    () => (activo ? Math.floor(Date.now() / 1000) : null),
    () => null,
  );
}

/**
 * Las dos formas de la fecha de cierre, en hora de Argentina. La zona va
 * fijada y no se toma del visitante: así el servidor y el navegador escriben
 * lo mismo, y alguien en otro huso lee la hora a la que de verdad cierra.
 */
function fechas(iso: string) {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat("es-AR", {
      timeZone: "America/Argentina/Buenos_Aires",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
      .formatToParts(new Date(iso))
      .map((parte) => [parte.type, parte.value]),
  );
  return {
    cierra: `${partes.weekday} ${partes.day} de ${partes.month} a las ${partes.hour}:${partes.minute} (hora Argentina)`,
    cerro: `Cerró el ${partes.day} de ${partes.month} de ${partes.year}`,
  };
}

function Cuenta({ valor, unidad }: { valor: number; unidad: string }) {
  return (
    <div className="flex min-w-[64px] flex-col items-center rounded-[14px] bg-white/10 px-3 py-3">
      <span className="font-[family-name:var(--font-yana-serif)] text-[28px] font-semibold leading-none text-white tabular-nums">
        {String(valor).padStart(2, "0")}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[color:var(--yana-navy-ink-dim)]">
        {unidad}
      </span>
    </div>
  );
}

export function Auction({ auction, work, whatsappLink }: Props) {
  const abierta = auction.status === "abierta";
  const fin = useMemo(() => new Date(auction.closesAt).getTime(), [auction.closesAt]);
  const cuando = useMemo(() => fechas(auction.closesAt), [auction.closesAt]);
  const segundo = useSegundo(abierta);

  const [nombre, setNombre] = useState("");
  const [oferta, setOferta] = useState("");
  const idNombre = useId();
  const idOferta = useId();

  // Hasta que el navegador da la hora, no se dibuja la cuenta atrás.
  const restante = segundo === null ? null : Math.max(0, fin - segundo * 1000);
  const cerradaEnVivo = restante !== null && restante === 0;
  const mostrarOfertas = abierta && !cerradaEnVivo;

  const dias = restante === null ? 0 : Math.floor(restante / 86400000);
  const horas = restante === null ? 0 : Math.floor((restante % 86400000) / 3600000);
  const minutos = restante === null ? 0 : Math.floor((restante % 3600000) / 60000);
  const segundos = restante === null ? 0 : Math.floor((restante % 60000) / 1000);

  const consulta = (() => {
    if (mostrarOfertas) {
      const importe = oferta.trim();
      const quien = nombre.trim();
      const texto =
        `Hola Yana, soy ${quien || "…"} y quiero ofertar ` +
        `${importe ? `US$ ${importe}` : "…"} por «${work.title}».`;
      return `${whatsappLink}?text=${encodeURIComponent(texto)}`;
    }
    const texto = `Hola Yana, me interesa la obra «${work.title}». ¿Podrías contarme más?`;
    return `${whatsappLink}?text=${encodeURIComponent(texto)}`;
  })();

  return (
    <section
      id="subasta"
      aria-labelledby="subasta-titulo"
      className="bg-gradient-to-br from-[color:var(--yana-navy)] to-[color:var(--yana-navy-deep)]"
    >
      <div className="mx-auto max-w-[1152px] px-5 py-24 sm:px-6 sm:py-32">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
          <div className="relative mx-auto w-full max-w-[320px]">
            {work.image && work.width && work.height ? (
              <Image
                src={work.image}
                alt={`${work.title} — obra de Yana Samsonova`}
                width={work.width}
                height={work.height}
                sizes="(min-width: 768px) 320px, 80vw"
                className="h-auto w-full rounded-[18px]"
              />
            ) : null}
            {!mostrarOfertas && (
              <span className="absolute left-4 top-4 rounded-full bg-[color:var(--yana-navy-deep)]/85 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                Subasta finalizada
              </span>
            )}
          </div>

          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-[color:var(--yana-accent-dim)]">
              Subasta online · {auction.edition}
            </p>
            <h2
              id="subasta-titulo"
              className="mt-5 font-[family-name:var(--font-yana-serif)] text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.12] tracking-[-0.01em] text-white"
            >
              {work.title}
            </h2>
            <p className="mt-4 text-[14px] text-[color:var(--yana-navy-ink-dim)]">
              {work.medium} · {work.dimensions} · Firmada, con certificado de autenticidad
            </p>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.7] text-[color:var(--yana-navy-ink)]">
              {mostrarOfertas ? auction.lead : auction.closedNote}
            </p>

            {mostrarOfertas ? (
              <>
                <div className="mt-8 flex flex-wrap gap-3" aria-live="off">
                  <Cuenta valor={dias} unidad="Días" />
                  <Cuenta valor={horas} unidad="Horas" />
                  <Cuenta valor={minutos} unidad="Min" />
                  <Cuenta valor={segundos} unidad="Seg" />
                </div>
                <p className="mt-4 text-[14px] text-[color:var(--yana-navy-ink)]">
                  Cierra el <strong className="font-medium text-white">{cuando.cierra}</strong>.
                </p>

                <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-3">
                  <div>
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-navy-ink-dim)]">
                      Oferta inicial
                    </dt>
                    <dd className="mt-1 font-[family-name:var(--font-yana-serif)] text-[22px] font-semibold text-white">
                      {auction.openingBid}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-navy-ink-dim)]">
                      Incremento mínimo
                    </dt>
                    <dd className="mt-1 font-[family-name:var(--font-yana-serif)] text-[22px] font-semibold text-white">
                      {auction.minIncrement}
                    </dd>
                  </div>
                </dl>

                {/* No hay servidor que reciba ofertas: los campos sólo arman el
                    mensaje de WhatsApp, que es donde Yana las registra. */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="sm:flex-1">
                    <label
                      htmlFor={idNombre}
                      className="block text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-navy-ink-dim)]"
                    >
                      Tu nombre
                    </label>
                    <input
                      id={idNombre}
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      autoComplete="name"
                      className="mt-2 w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-[color:var(--yana-accent)] focus:outline-none"
                      placeholder="Cómo te llamás"
                    />
                  </div>
                  <div className="sm:w-[180px]">
                    <label
                      htmlFor={idOferta}
                      className="block text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-navy-ink-dim)]"
                    >
                      Tu oferta (US$)
                    </label>
                    <input
                      id={idOferta}
                      value={oferta}
                      onChange={(e) => setOferta(e.target.value)}
                      inputMode="numeric"
                      className="mt-2 w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-[color:var(--yana-accent)] focus:outline-none"
                      placeholder="350"
                    />
                  </div>
                  <a
                    href={consulta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[color:var(--yana-accent)] px-7 py-3 text-[14px] font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85"
                  >
                    Ofertar por WhatsApp
                  </a>
                </div>

                <ol className="mt-12 grid gap-6 sm:grid-cols-2">
                  {auction.steps.map((step, i) => (
                    <li key={step.title}>
                      <p className="text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-accent-dim)]">
                        {i + 1} · {step.title}
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[color:var(--yana-navy-ink)]">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3">
                  <div>
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-navy-ink-dim)]">
                      Cierre
                    </dt>
                    <dd className="mt-1 text-[15px] text-white">{cuando.cerro}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-navy-ink-dim)]">
                      Oferta inicial
                    </dt>
                    <dd className="mt-1 text-[15px] text-white">{auction.openingBid}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-[color:var(--yana-navy-ink-dim)]">
                      Incremento mínimo
                    </dt>
                    <dd className="mt-1 text-[15px] text-white">{auction.minIncrement}</dd>
                  </div>
                </dl>

                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a
                    href={consulta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[color:var(--yana-accent)] px-7 py-3 text-[14px] font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85"
                  >
                    Consultar por esta obra
                  </a>
                  <Link
                    href={`/yana/obras/${work.slug}`}
                    className="border-b border-[color:var(--yana-accent)] pb-1 text-[12px] uppercase tracking-[0.08em] text-white transition-opacity hover:opacity-80"
                  >
                    Ver la ficha completa
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
