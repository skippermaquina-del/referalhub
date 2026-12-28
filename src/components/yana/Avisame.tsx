"use client";

import { useState } from "react";

/**
 * «Avisame»: el bloque que recoge a quien todavía no compra.
 *
 * Casi nadie compra un cuadro la primera vez que entra a un sitio. Hasta
 * ahora, quien miraba y no escribía se iba sin dejar rastro, y la única
 * manera de volver a alcanzarlo era que se acordara solo. La subasta pasada
 * se cerró sin ofertas, y no se puede saber si fue por el precio o porque no
 * se enteró nadie: no había a quién avisarle.
 *
 * Pide un nombre y una sola vía de contacto, no las dos. Cada campo de más
 * es gente que abandona el formulario, y para mandar un aviso con el correo
 * alcanza.
 */

type Estado = "quieto" | "enviando" | "listo" | "error";

export function Avisame({ origen = "home" }: { origen?: string }) {
  const [estado, setEstado] = useState<Estado>("quieto");
  const [mensaje, setMensaje] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;

    const datos = new FormData(e.currentTarget);
    const nombre = String(datos.get("nombre") ?? "").trim();
    const contacto = String(datos.get("contacto") ?? "").trim();

    if (!nombre) {
      setEstado("error");
      setMensaje("Me falta tu nombre.");
      return;
    }
    if (!contacto) {
      setEstado("error");
      setMensaje("Dejame un correo o un WhatsApp para poder avisarte.");
      return;
    }

    // Un solo campo para las dos cosas: si tiene arroba es correo, si no, teléfono.
    const esCorreo = contacto.includes("@");
    if (esCorreo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contacto)) {
      setEstado("error");
      setMensaje("Ese correo no parece completo, ¿lo mirás?");
      return;
    }
    if (!esCorreo && contacto.replace(/\D/g, "").length < 8) {
      setEstado("error");
      setMensaje("Ese número parece corto. Puede ser con código de área.");
      return;
    }

    setEstado("enviando");
    try {
      const res = await fetch("/api/yana/avisame", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          email: esCorreo ? contacto : "",
          whatsapp: esCorreo ? "" : contacto,
          origen,
          website: datos.get("website") ?? "",
        }),
      });
      const json = await res.json().catch(() => ({ ok: false }));
      if (res.ok && json.ok) {
        setEstado("listo");
        return;
      }
      setEstado("error");
      setMensaje(
        json.error === "correo_invalido" || json.error === "whatsapp_invalido"
          ? "Revisá el correo o el número, algo no cierra."
          : "No pude anotarte. Probá de nuevo en un rato, o escribime por WhatsApp.",
      );
    } catch {
      setEstado("error");
      // Lo más probable es que se haya cortado la conexión, no que el sitio falle.
      setMensaje("Se cortó al enviar. Fijate la conexión y probá otra vez.");
    }
  }

  if (estado === "listo") {
    return (
      <div className="mx-auto max-w-[34rem] rounded-[24px] border border-[color:var(--yana-accent)]/35 bg-white/70 px-8 py-10 text-center">
        <p className="yana-script text-[26px] text-[color:var(--yana-accent-dim)]">Listo</p>
        <p className="mt-3 text-[15px] leading-[1.6] text-[color:var(--yana-ink-dim)]">
          Te aviso cuando abra la próxima subasta y cuando termine una obra
          nueva. Nada más que eso.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="mx-auto mt-10 max-w-[34rem]" noValidate>
      {/* Campo trampa: invisible para una persona, irresistible para un bot. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="yana-website">No completar</label>
        <input id="yana-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Tu nombre</span>
          <input
            name="nombre"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Cómo te llamás"
            className="w-full rounded-full border border-[color:var(--yana-hairline)] bg-white px-5 py-3 text-[15px] text-[color:var(--yana-ink)] placeholder:text-[color:var(--yana-ink-dim)]/60 focus:border-[color:var(--yana-accent)] focus:outline-none"
          />
        </label>
        <label className="flex-1">
          <span className="sr-only">Tu correo o tu WhatsApp</span>
          <input
            name="contacto"
            type="text"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="Correo o WhatsApp"
            className="w-full rounded-full border border-[color:var(--yana-hairline)] bg-white px-5 py-3 text-[15px] text-[color:var(--yana-ink)] placeholder:text-[color:var(--yana-ink-dim)]/60 focus:border-[color:var(--yana-accent)] focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-col items-center gap-4">
        <button
          type="submit"
          disabled={estado === "enviando"}
          className="inline-flex items-center justify-center rounded-full bg-[color:var(--yana-accent)] px-8 py-3 text-[14px] font-medium uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {estado === "enviando" ? "Anotándote…" : "Avisame"}
        </button>
        <p className="text-[12px] leading-[1.5] text-[color:var(--yana-ink-dim)]">
          Sólo subastas y obras nuevas. Te podés dar de baja cuando quieras.
        </p>
      </div>

      {/* `role="alert"` para que el lector de pantalla lo lea al aparecer. */}
      {estado === "error" && (
        <p role="alert" className="mt-4 text-center text-[14px] text-[#9c3330]">
          {mensaje}
        </p>
      )}
    </form>
  );
}
