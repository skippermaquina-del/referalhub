"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { JOBS } from "@/data/superhman-pricing";

/**
 * Resultados: qué pasó con cada cotización.
 *
 * Es la mitad que faltaba. Una cotización guardada sin saber si el cliente la
 * aceptó no dice nada: lo que calibra los precios no es lo que pediste, es lo
 * que te dijeron que sí y por cuánto terminaste cobrando.
 *
 * De ahí que el campo que más importa no sea "aceptada" sino el precio final.
 * Si cotizaste $310 y cobraste $280, eso dice que el modelo está alto, y ese
 * es exactamente el número que hace falta para corregirlo. Por eso al marcar
 * "aceptada" el precio final viene puesto en lo cotizado: si coincide, es un
 * toque; si no, se cambia y ahí está el dato.
 *
 * Se usa al final del día, en la van, con una mano. Tres toques por fila.
 */

type Quote = {
  id: number;
  created_at: string;
  job: string;
  quantity: number;
  total: string | number;
  outcome: "accepted" | "rejected" | "no_reply" | null;
  final_price: string | number | null;
  description: string | null;
  custom_job: string | null;
  photos: string[] | null;
};

type Resumen = {
  total: number;
  aceptadas: number;
  rechazadas: number;
  sinRespuesta: number;
  sinMarcar: number;
  desvio: number | null;
};

const RESULTADOS = [
  { id: "accepted", label: "La tomó", clase: "si" },
  { id: "rejected", label: "No la tomó", clase: "no" },
  { id: "no_reply", label: "No contestó", clase: "quizas" },
] as const;

const nombreJob = (q: Quote) =>
  q.custom_job?.trim() || JOBS.find((j) => j.id === q.job)?.label || q.job;

function cuando(iso: string): string {
  const dias = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (dias <= 0) return "hoy";
  if (dias === 1) return "ayer";
  if (dias < 7) return `hace ${dias} días`;
  return new Date(iso).toLocaleDateString("es", { day: "numeric", month: "short" });
}

export function QuoteOutcomes({ code }: { code: string }) {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [estado, setEstado] = useState<"cargando" | "listo" | "error">("cargando");
  /** La fila abierta para anotar el precio final. */
  const [anotando, setAnotando] = useState<number | null>(null);
  const [precio, setPrecio] = useState("");
  const [guardando, setGuardando] = useState<number | null>(null);

  const cargar = useCallback(async () => {
    try {
      const res = await fetch(`/api/t/superhman/quotes`, { headers: { "x-admin-code": code } });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { quotes: Quote[]; resumen: Resumen };
      setQuotes(data.quotes ?? []);
      setResumen(data.resumen ?? null);
      setEstado("listo");
    } catch {
      setEstado("error");
    }
  }, [code]);

  useEffect(() => {
    void cargar();
  }, [cargar]);

  async function marcar(id: number, outcome: string, finalPrice: number | null) {
    setGuardando(id);
    try {
      const res = await fetch(`/api/t/superhman/quotes`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-code": code },
        body: JSON.stringify({ id, outcome, final_price: finalPrice }),
      });
      if (res.ok) {
        setAnotando(null);
        setPrecio("");
        await cargar();
      }
    } finally {
      setGuardando(null);
    }
  }

  /** Al tocar "La tomó" se abre el precio final, ya puesto en lo cotizado. */
  function elegir(q: Quote, outcome: string) {
    if (outcome === "accepted") {
      setAnotando(q.id);
      setPrecio(String(Math.round(Number(q.total))));
      return;
    }
    void marcar(q.id, outcome, null);
  }

  const pendientes = useMemo(() => quotes.filter((q) => !q.outcome), [quotes]);
  const cerradas = useMemo(() => quotes.filter((q) => q.outcome), [quotes]);

  if (estado === "cargando") return <p className="q-estado">Buscando…</p>;
  if (estado === "error") {
    return <p className="q-estado">No se pudo cargar. Revisá el código y volvé a entrar.</p>;
  }

  return (
    <div className="q-res">
      {resumen && resumen.total > 0 && (
        <div className="q-cifras">
          <div>
            <strong>{resumen.total}</strong>
            <span>cotizadas</span>
          </div>
          <div>
            <strong>
              {resumen.aceptadas + resumen.rechazadas > 0
                ? `${Math.round((resumen.aceptadas / (resumen.aceptadas + resumen.rechazadas)) * 100)}%`
                : "—"}
            </strong>
            <span>las toman</span>
          </div>
          <div>
            <strong className={resumen.desvio && resumen.desvio < 0 ? "bajo" : undefined}>
              {resumen.desvio === null
                ? "—"
                : resumen.desvio === 0
                  ? "clavado"
                  : `${resumen.desvio > 0 ? "+" : "−"}$${Math.abs(resumen.desvio)}`}
            </strong>
            <span>cobrado vs. cotizado</span>
          </div>
        </div>
      )}

      {resumen && resumen.total === 0 && (
        <p className="q-vacio">
          Todavía no hay ninguna cotización guardada. Guardá la primera desde la otra pestaña y
          volvé acá cuando el cliente te conteste.
        </p>
      )}

      {pendientes.length > 0 && (
        <section className="q-grupo">
          <h2>Falta saber qué pasó</h2>
          <ul className="q-filas">
            {pendientes.map((q) => (
              <li key={q.id}>
                <div className="q-fila-top">
                  <div>
                    <p className="q-fila-job">{nombreJob(q)}</p>
                    <p className="q-fila-meta">
                      {cuando(q.created_at)}
                      {q.quantity > 1 ? ` · ${q.quantity}×` : ""}
                      {q.photos?.length ? ` · ${q.photos.length} foto${q.photos.length > 1 ? "s" : ""}` : ""}
                    </p>
                  </div>
                  <b>${Math.round(Number(q.total))}</b>
                </div>

                {q.description && <p className="q-fila-desc">{q.description}</p>}

                {anotando === q.id ? (
                  <form
                    className="q-final"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const n = Number(precio);
                      void marcar(q.id, "accepted", Number.isFinite(n) && n >= 0 ? n : null);
                    }}
                  >
                    <label htmlFor={`f-${q.id}`}>¿Cuánto cobraste al final?</label>
                    <div>
                      <span>$</span>
                      <input
                        id={`f-${q.id}`}
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={5}
                        value={precio}
                        onChange={(e) => setPrecio(e.target.value)}
                        autoFocus
                      />
                      <button type="submit" disabled={guardando === q.id}>
                        {guardando === q.id ? "…" : "Listo"}
                      </button>
                    </div>
                    <small>Si cobraste lo cotizado, tocá Listo sin cambiar nada.</small>
                  </form>
                ) : (
                  <div className="q-marcar">
                    {RESULTADOS.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        className={o.clase}
                        disabled={guardando === q.id}
                        onClick={() => elegir(q, o.id)}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {cerradas.length > 0 && (
        <section className="q-grupo">
          <h2>Ya resueltas</h2>
          <ul className="q-filas cerradas">
            {cerradas.map((q) => {
              const res = RESULTADOS.find((o) => o.id === q.outcome);
              const fin = q.final_price === null ? null : Math.round(Number(q.final_price));
              const cot = Math.round(Number(q.total));
              return (
                <li key={q.id}>
                  <div className="q-fila-top">
                    <div>
                      <p className="q-fila-job">{nombreJob(q)}</p>
                      <p className="q-fila-meta">
                        {cuando(q.created_at)} ·{" "}
                        <i className={res?.clase}>{res?.label ?? q.outcome}</i>
                      </p>
                    </div>
                    <b>
                      {fin === null ? (
                        `$${cot}`
                      ) : fin === cot ? (
                        `$${cot}`
                      ) : (
                        <>
                          <s>${cot}</s> ${fin}
                        </>
                      )}
                    </b>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
