"use client";

import { useMemo, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { Mark } from "@/components/superhman/HomePage";
import { QuoteOutcomes } from "@/components/superhman/QuoteOutcomes";
import { MAX_FOTOS } from "@/lib/quote-photo-limits";
import {
  GLOBALES,
  JOBS,
  cotizar,
  grupoVisible,
  mensaje,
  type Job,
  type Lang,
  type Seleccion,
} from "@/data/superhman-pricing";

/**
 * Herramienta interna de cotización.
 *
 * Está pensada para usarse con el teléfono en una mano, mirando una foto que
 * el cliente acaba de mandar: elegís el trabajo, tocás tres o cuatro cosas, y
 * sale el número y el mensaje listo para pegar.
 *
 * Cada cotización se guarda. No es por prolijidad: son los datos con los que
 * después se le pueden poner precios reales a una calculadora pública, en vez
 * de inventarlos.
 *
 * La foto no cotiza. Describe, cuenta, avisa y dice qué preguntar; lo que
 * sugiere son botones que hay que tocar. Una sugerencia equivocada cuesta
 * cero porque está a la vista.
 */

const LANGS: { id: Lang; label: string }[] = [
  { id: "es", label: "Español" },
  { id: "en", label: "English" },
  { id: "ru", label: "Русский" },
];

type Lectura = {
  resumen: string;
  piezas: number | null;
  preguntar: string[];
  alertas: string[];
  sugerencias: { choice: string; option: string }[];
};

const supabase =
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    : null;

/** Opciones por defecto: la primera de cada grupo de una sola elección. */
function porDefecto(job: Job): Seleccion {
  const sel: Seleccion = {};
  for (const c of [...job.choices, ...GLOBALES]) {
    if (!c.multiple) sel[c.id] = c.options[0].id;
    else sel[c.id] = [];
  }
  return sel;
}

/**
 * Achica la foto antes de subirla. Un teléfono saca 4 MB; 1600 px al lado
 * largo pesa unos 300 KB, sube en un parpadeo con datos móviles y la IA ve
 * exactamente lo mismo. Si el navegador no puede abrirla (pasa con HEIC fuera
 * de Safari), se sube tal cual y el servidor se arregla.
 */
async function achicar(file: File): Promise<{ cuerpo: Blob; tipo: string }> {
  const MAX = 1600;
  const crudo = { cuerpo: file as Blob, tipo: file.type || "image/jpeg" };
  try {
    const bitmap = await createImageBitmap(file);
    const escala = Math.min(1, MAX / Math.max(bitmap.width, bitmap.height));
    if (escala === 1 && file.size < 1_500_000) return crudo;

    const lienzo = document.createElement("canvas");
    lienzo.width = Math.round(bitmap.width * escala);
    lienzo.height = Math.round(bitmap.height * escala);
    const ctx = lienzo.getContext("2d");
    if (!ctx) return crudo;
    ctx.drawImage(bitmap, 0, 0, lienzo.width, lienzo.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((r) => lienzo.toBlob(r, "image/jpeg", 0.85));
    return blob ? { cuerpo: blob, tipo: "image/jpeg" } : crudo;
  } catch {
    return crudo;
  }
}

export function QuoteTool() {
  const [code, setCode] = useState("");
  const [entrado, setEntrado] = useState(false);
  const [vista, setVista] = useState<"cotizar" | "resultados">("cotizar");
  const [jobId, setJobId] = useState<string>(JOBS[0].id);
  const [cantidad, setCantidad] = useState(1);
  const [sel, setSel] = useState<Seleccion>(() => porDefecto(JOBS[0]));
  const [lang, setLang] = useState<Lang>("es");
  const [copiado, setCopiado] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [guardado, setGuardado] = useState<"no" | "si" | "error">("no");

  const [descripcion, setDescripcion] = useState("");
  /** Para "Otro trabajo": como lo describe Andy y cuanto cobra. */
  const [propio, setPropio] = useState("");
  const [precioPropio, setPrecioPropio] = useState("");
  /** Una foto ya subida: la miniatura local y su ruta en el almacén. */
  const [fotos, setFotos] = useState<{ vista: string; path: string }[]>([]);
  const [subiendo, setSubiendo] = useState(0);
  const [fase, setFase] = useState<
    "nada" | "subiendo" | "leyendo" | "lista" | "error" | "sinalmacen"
  >("nada");
  const [motivo, setMotivo] = useState<string | null>(null);
  const [lectura, setLectura] = useState<Lectura | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const job = useMemo(() => JOBS.find((j) => j.id === jobId)!, [jobId]);
  const base = Number(precioPropio);
  const r = useMemo(
    () => cotizar(job, sel, cantidad, Number.isFinite(base) ? base : undefined, propio),
    [job, sel, cantidad, base, propio],
  );
  const texto = useMemo(() => mensaje(job, r, lang), [job, r, lang]);

  const headers = () => ({ "Content-Type": "application/json", "x-admin-code": code });

  function elegirJob(id: string) {
    const j = JOBS.find((x) => x.id === id)!;
    setJobId(id);
    setCantidad(1);
    // Los globales elegidos se conservan: la zona no cambia entre trabajos.
    setSel((prev) => {
      const base = porDefecto(j);
      for (const c of GLOBALES) base[c.id] = prev[c.id] ?? base[c.id];
      return base;
    });
    // La lectura era de otro trabajo: sus sugerencias ya no aplican. Las
    // fotos se quedan, porque son del mismo trabajo que el cliente mando.
    setLectura(null);
    setMotivo(null);
    setFase(fotos.length ? "lista" : "nada");
    setGuardado("no");
  }

  function set(choiceId: string, optionId: string, multiple: boolean) {
    setGuardado("no");
    setSel((prev) => {
      if (!multiple) return { ...prev, [choiceId]: optionId };
      const actual = Array.isArray(prev[choiceId]) ? (prev[choiceId] as string[]) : [];
      return {
        ...prev,
        [choiceId]: actual.includes(optionId)
          ? actual.filter((x) => x !== optionId)
          : [...actual, optionId],
      };
    });
  }

  const marcado = (choiceId: string, optionId: string) => {
    const v = sel[choiceId];
    return Array.isArray(v) ? v.includes(optionId) : v === optionId;
  };

  /**
   * Sugerencias que todavía valen: las ya aplicadas se van, y con ellas el
   * bloque entero si no queda ninguna. Antes el título quedaba colgado sin
   * nada debajo apenas tocabas la última.
   */
  const pendientes = useMemo(
    () => (lectura?.sugerencias ?? []).filter((s) => !marcado(s.choice, s.option)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lectura, sel],
  );
  const proponeCantidad = Boolean(lectura?.piezas && lectura.piezas !== cantidad);

  const etiqueta = (choiceId: string, optionId: string) => {
    const c = job.choices.find((x) => x.id === choiceId);
    return c?.options.find((o) => o.id === optionId)?.label ?? optionId;
  };

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      /* el textarea queda seleccionable igual */
    }
  }

  /** Sube una sola foto y devuelve su ruta, o null si no se pudo. */
  async function subirUna(file: File): Promise<string | null> {
    const { cuerpo, tipo } = await achicar(file);
    const res = await fetch(`/api/t/superhman/quotes/photo`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ type: tipo, size: cuerpo.size }),
    });
    if (!res.ok) return null;
    const { path, token } = (await res.json()) as { path: string; token: string };
    const { error } = await supabase!.storage
      .from("quotes")
      .uploadToSignedUrl(path, token, cuerpo, { contentType: tipo });
    return error ? null : path;
  }

  async function agregarFotos(files: File[]) {
    // Sin cliente de Supabase no hay a dónde subirlas. Pasa si falta una
    // variable en Vercel; antes esto no hacía nada y no decía nada.
    if (!supabase) {
      setFase("sinalmacen");
      return;
    }
    const lugar = MAX_FOTOS - fotos.length;
    const nuevos = files.slice(0, Math.max(0, lugar));
    if (nuevos.length === 0) return;

    setGuardado("no");
    setMotivo(null);
    setFase("subiendo");
    setSubiendo(nuevos.length);

    const subidas: { vista: string; path: string }[] = [];
    for (const file of nuevos) {
      try {
        const path = await subirUna(file);
        if (path) subidas.push({ vista: URL.createObjectURL(file), path });
      } catch {
        /* esta no entró; las demás siguen */
      }
      setSubiendo((n) => n - 1);
    }

    if (subidas.length === 0) {
      setFase("error");
      setMotivo("subida");
      return;
    }
    const todas = [...fotos, ...subidas];
    setFotos(todas);
    // Las fotos nuevas cambian el conjunto, así que la lectura anterior ya no
    // lo describe: se lee todo junto otra vez.
    setLectura(null);
    await leer(todas.map((f) => f.path));
  }

  async function leer(paths: string[]) {
    if (paths.length === 0) return;
    setFase("leyendo");
    setMotivo(null);
    try {
      const res = await fetch(`/api/t/superhman/quotes/analyze`, {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({ paths, job: job.id }),
      });
      const cuerpo = (await res.json().catch(() => ({}))) as Partial<Lectura> & {
        motivo?: string;
      };
      if (!res.ok) {
        // El motivo lo manda el servidor. Sin esto, un fallo solo quedaba en
        // un log que en este plan dura una hora.
        setMotivo(cuerpo.motivo ?? `http ${res.status}`);
        setFase("error");
        return;
      }
      setLectura(cuerpo as Lectura);
      setFase("lista");
    } catch {
      setMotivo("sin_red");
      setFase("error");
    }
  }

  /** Saca una foto del conjunto. Lo que quedó ya no es lo que se leyó. */
  function sacarFoto(path: string) {
    const quedan = fotos.filter((f) => f.path !== path);
    setFotos(quedan);
    setLectura(null);
    setMotivo(null);
    setFase(quedan.length ? "lista" : "nada");
    setGuardado("no");
    if (fileInput.current) fileInput.current.value = "";
  }

  async function guardar() {
    setGuardando(true);
    try {
      const res = await fetch(`/api/t/superhman/quotes`, {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({
          job: job.id,
          quantity: r.cantidad,
          options: sel,
          total: r.total,
          description: descripcion,
          custom_job: job.libre ? propio : null,
          custom_base: job.libre && base > 0 ? base : null,
          photos: fotos.map((f) => f.path),
          photos_read: lectura,
        }),
      });
      setGuardado(res.ok ? "si" : "error");
    } catch {
      setGuardado("error");
    } finally {
      setGuardando(false);
    }
  }

  if (!entrado) {
    return (
      <form
        className="q-gate"
        onSubmit={(e) => {
          e.preventDefault();
          if (code.trim()) setEntrado(true);
        }}
      >
        <Mark className="q-mark" />
        <span className="q-brand">
          SUPER<i>H</i>MAN
        </span>
        <h1>Cotizador</h1>
        <p>Herramienta interna.</p>
        <input
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Código"
          autoComplete="off"
          aria-label="Código"
        />
        <button type="submit">Entrar</button>
      </form>
    );
  }

  return (
    <div className="q">
      <header className="q-top">
        <Mark className="q-mark" />
        <span className="q-brand">
          SUPER<i>H</i>MAN
        </span>
        <h1>Cotizador</h1>
      </header>

      {/* Dos mitades de lo mismo: poner el precio, y despues enterarse de si
          servia. Sin la segunda, la primera nunca aprende. */}
      <div className="q-tabs">
        <button
          type="button"
          className={vista === "cotizar" ? "on" : ""}
          onClick={() => setVista("cotizar")}
        >
          Cotizar
        </button>
        <button
          type="button"
          className={vista === "resultados" ? "on" : ""}
          onClick={() => setVista("resultados")}
        >
          Resultados
        </button>
      </div>

      {vista === "resultados" && <QuoteOutcomes code={code} />}

      {vista === "cotizar" && (
        <>
        <div className="q-jobs">
          {JOBS.map((j) => (
            <button
              key={j.id}
              type="button"
              className={j.id === jobId ? "on" : ""}
              onClick={() => elegirJob(j.id)}
            >
              {j.corto}
            </button>
          ))}
        </div>

        <p className="q-elegido">{job.label}</p>

        {/* Un trabajo que el catálogo no tiene. El precio lo pone Andy; lo que
            el cotizador sí sabe son los recargos globales, que son los que uno
            se olvida cuando tira un número de memoria. */}
        {job.libre && (
          <div className="q-libre">
            <div className="q-desc">
              <label htmlFor="q-l">¿Qué trabajo es?</label>
              <input
                id="q-l"
                type="text"
                value={propio}
                onChange={(e) => {
                  setPropio(e.target.value);
                  setGuardado("no");
                }}
                placeholder="Cambiar 3 tablas del deck"
              />
            </div>
            <div className="q-desc">
              <label htmlFor="q-p">¿Cuánto cobrás?</label>
              <div className="q-precio">
                <span>$</span>
                <input
                  id="q-p"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={5}
                  value={precioPropio}
                  onChange={(e) => {
                    setPrecioPropio(e.target.value);
                    setGuardado("no");
                  }}
                  placeholder="200"
                />
              </div>
              <small>Sin el viaje ni la urgencia: esos los agrega el cotizador.</small>
            </div>
          </div>
        )}

        {/* Lo que pidió el cliente, con sus palabras. Dentro de seis meses es
            esto, y no las opciones, lo que explica por qué el número fue ese. */}
        <div className="q-desc">
          <label htmlFor="q-d">Qué pidió el cliente</label>
          <textarea
            id="q-d"
            rows={3}
            value={descripcion}
            onChange={(e) => {
              setDescripcion(e.target.value);
              setGuardado("no");
            }}
            placeholder="Lo que te dijo, tal cual. Dirección, piso, a qué hora puede."
          />
        </div>

        {/* La foto. No cotiza: describe, cuenta y dice qué preguntar. */}
        <div className="q-foto">
          {/* Sin `capture`. Con ese atributo el telefono va derecho a la camara
              y no deja elegir del rollo, que es el caso mas comun: la foto la
              mando el cliente por WhatsApp. Sin el, iOS muestra su propio menu
              con "Fototeca", "Tomar foto" y "Elegir archivo", que son las tres
              que hacen falta. */}
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => {
              const fs = Array.from(e.target.files ?? []);
              if (fs.length) void agregarFotos(fs);
            }}
          />

          {fotos.length > 0 && (
            <div className="q-tiras">
              {fotos.map((f, i) => (
                <div className="q-tira" key={f.path}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.vista} alt={`Foto ${i + 1} del trabajo`} />
                  <button type="button" onClick={() => sacarFoto(f.path)} aria-label={`Sacar la foto ${i + 1}`}>
                    ×
                  </button>
                </div>
              ))}
              {Array.from({ length: subiendo }).map((_, i) => (
                <div className="q-tira cargando" key={`sube-${i}`} aria-label="Subiendo" />
              ))}
            </div>
          )}

          <p className="q-estado" aria-live="polite">
            {fase === "subiendo" && (subiendo > 1 ? `Subiendo ${subiendo} fotos…` : "Subiendo…")}
            {fase === "leyendo" &&
              (fotos.length > 1 ? `Mirando las ${fotos.length} fotos juntas…` : "Mirando la foto…")}
            {fase === "sinalmacen" && "No hay dónde guardarlas: falta configurar el almacén."}
            {fase === "error" && (
              <>
                No se pudo leer{motivo ? ` (${motivo})` : ""}.{" "}
                {fotos.length > 0 && "Las fotos quedaron guardadas igual."}
              </>
            )}
            {fase === "lista" && !lectura && fotos.length > 0 && "Guardadas, sin leer."}
          </p>

          <div className="q-foto-btns">
            {fotos.length < MAX_FOTOS && fase !== "subiendo" && (
              <button type="button" className="q-foto-add" onClick={() => fileInput.current?.click()}>
                {fotos.length === 0 ? "Agregar fotos del trabajo" : "Agregar otra"}
                {fotos.length === 0 && <small>Sacalas ahora o elegí las que te mandó el cliente</small>}
              </button>
            )}
            {fotos.length > 0 && fase !== "leyendo" && fase !== "subiendo" && (
              <button type="button" onClick={() => void leer(fotos.map((f) => f.path))}>
                {lectura ? "Leer de nuevo" : fotos.length > 1 ? "Leer las fotos" : "Leer la foto"}
              </button>
            )}
          </div>
        </div>

        {lectura && (
          <div className="q-lectura">
            {lectura.resumen && <p className="q-resumen">{lectura.resumen}</p>}

            {lectura.alertas.length > 0 && (
              <ul className="q-ojo">
                {lectura.alertas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            )}

            {lectura.preguntar.length > 0 && (
              <div className="q-preguntar">
                <h3>Preguntale al cliente</h3>
                <ul>
                  {lectura.preguntar.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            )}

            {(pendientes.length > 0 || proponeCantidad) && (
              <div className="q-sug">
                <h3>¿Es esto? Tocá para aplicarlo</h3>
                <div className="q-sug-btns">
                  {proponeCantidad && (
                    <button type="button" onClick={() => setCantidad(lectura.piezas!)}>
                      {lectura.piezas} {job.perUnit?.unidad ?? "piezas"}
                    </button>
                  )}
                  {pendientes.map((s) => (
                      <button
                        key={`${s.choice}-${s.option}`}
                        type="button"
                        onClick={() => {
                          const c = job.choices.find((x) => x.id === s.choice);
                          set(s.choice, s.option, Boolean(c?.multiple));
                        }}
                      >
                        {etiqueta(s.choice, s.option)}
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {job.perUnit && (
          <div className="q-qty">
            <label htmlFor="q-n">{job.perUnit.label}</label>
            <div>
              <button type="button" onClick={() => setCantidad((n) => Math.max(1, n - 1))} aria-label="Menos">
                −
              </button>
              <output id="q-n">{cantidad}</output>
              <button
                type="button"
                onClick={() => setCantidad((n) => Math.min(job.perUnit!.max, n + 1))}
                aria-label="Más"
              >
                +
              </button>
            </div>
          </div>
        )}

        {[...job.choices, ...GLOBALES].filter((c) => grupoVisible(c, sel)).map((c) => (
          <fieldset className="q-group" key={`${job.id}-${c.id}`}>
            <legend>{c.label}</legend>
            <div className="q-opts">
              {c.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={marcado(c.id, o.id) ? "on" : ""}
                  aria-pressed={marcado(c.id, o.id)}
                  onClick={() => set(c.id, o.id, Boolean(c.multiple))}
                >
                  {o.label}
                  {o.delta ? <i>+${o.delta}</i> : null}
                  {o.mult && o.mult !== 1 ? <i>×{o.mult}</i> : null}
                </button>
              ))}
            </div>
          </fieldset>
        ))}

        {r.avisos.length > 0 && (
          <ul className="q-warn">
            {r.avisos.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        )}

        {/* En un trabajo que no hay que tomar no se muestra precio. Un número en
            pantalla termina mandándose igual, por más avisos que haya al lado. */}
        <div className="q-total" hidden={r.bloqueado || r.falta.length > 0}>
          <h3>Cómo se arma</h3>
          <ul className="q-break">
            <li>
              <span>
                Base{r.cantidad > 1 ? ` · ${r.cantidad} ${job.perUnit?.unidad ?? "piezas"}` : ""}
              </span>
              <b>${r.base}</b>
            </li>
            {r.lineas.map((l) => (
              <li key={l.label}>
                <span>{l.label}</span>
                <b>+${l.delta}</b>
              </li>
            ))}
            {r.multiplicador && (
              <li>
                <span>{r.multiplicador.label}</span>
                <b>×{r.multiplicador.mult}</b>
              </li>
            )}
            {r.tocoMinimo && (
              <li className="q-min">
                <span>Mínimo de salida</span>
                <b>${r.total}</b>
              </li>
            )}
          </ul>
        </div>

        <div className="q-msg">
          <div className="q-langs">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={l.id === lang ? "on" : ""}
                onClick={() => setLang(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <textarea
            readOnly
            value={texto}
            rows={9}
            aria-label="Mensaje para el cliente"
            placeholder={
              r.falta.length > 0
                ? `El mensaje aparece cuando pongas ${r.falta.join(" y ")}. Sin eso no hay cotización, y un precio de relleno es peor que ninguno.`
                : undefined
            }
          />
        </div>

        <div className="q-save">
          <button
            type="button"
            onClick={guardar}
            disabled={guardando || guardado === "si" || r.falta.length > 0}
          >
            {guardado === "si" ? "Guardada" : guardando ? "Guardando…" : "Guardar cotización"}
          </button>
          {guardado === "error" && <span className="bad">No se pudo guardar. Revisá el código.</span>}
          {guardado === "si" && <span className="ok">Queda para fijar precios reales más adelante.</span>}
        </div>

        {/* Barra fija: el precio y el copiar siguen a mano aunque estés arriba
            de todo eligiendo opciones. Es la pantalla que se usa parado en la
            puerta de un cliente, no sentado. */}
        <div className={`q-bar${r.bloqueado ? " blocked" : ""}${r.falta.length ? " falta" : ""}`}>
            <strong>
              {r.falta.length > 0
                ? `Falta ${r.falta.join(" y ")}`
                : r.bloqueado
                  ? "Este no lo tomes"
                  : `$${r.total}`}
            </strong>
            {r.falta.length === 0 && (
              <button type="button" onClick={copiar}>
                {copiado ? "Copiado" : r.bloqueado ? "Copiar respuesta" : "Copiar mensaje"}
              </button>
            )}
          </div>
        </>
      )}

    </div>
  );
}
