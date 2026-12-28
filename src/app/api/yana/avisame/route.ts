/**
 * «Avisame»: alta en la lista de avisos de Yana.
 *
 * Guarda en la tabla `yana_avisos` de Supabase. Tabla propia y no una fila
 * más en `leads`, que es de Allegiant: ahí el teléfono es obligatorio y hay
 * columnas de electrodoméstico y código postal que acá no significan nada.
 *
 * El correo de aviso es opcional y va después de guardar, nunca antes: si
 * Resend falla, la persona igual quedó anotada. Hoy `YANA_NOTIFY_EMAIL` no
 * está configurada y, mientras Resend no tenga el dominio verificado, sólo
 * puede escribirle a la dueña de la cuenta. Por eso la lista vive en la base
 * y se consulta en /api/yana/avisame/lista, que es lo que sí funciona.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;

let client: SupabaseClient | null = null;

/** Clave pública: la tabla tiene RLS y sólo permite insertar. Perezoso, para no romper el build sin env. */
function db(): SupabaseClient | null {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  if (!client) client = createClient(SUPABASE_URL, SUPABASE_KEY);
  return client;
}

function limpiar(valor: unknown, max: number): string {
  if (typeof valor !== "string") return "";
  return valor.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
}

/** Lo justo para descartar un error de tipeo. Si tiene arroba y un punto después, pasa. */
const pareceCorreo = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "json_invalido" }, { status: 400 });
  }

  // Campo trampa: los bots lo llenan, las personas no lo ven. Se responde que
  // sí sin guardar nada, para no darle al bot una señal de que lo detectaron.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const nombre = limpiar(body.nombre, 80);
  const email = limpiar(body.email, 120).toLowerCase();
  const whatsapp = limpiar(body.whatsapp, 30);
  const origen = limpiar(body.origen, 40) || "web";

  if (!nombre) {
    return Response.json({ ok: false, error: "falta_nombre" }, { status: 400 });
  }
  if (email && !pareceCorreo(email)) {
    return Response.json({ ok: false, error: "correo_invalido" }, { status: 400 });
  }
  if (whatsapp && whatsapp.replace(/\D/g, "").length < 8) {
    return Response.json({ ok: false, error: "whatsapp_invalido" }, { status: 400 });
  }
  if (!email && !whatsapp) {
    return Response.json({ ok: false, error: "falta_contacto" }, { status: 400 });
  }

  const supabase = db();
  if (!supabase) {
    console.error("[yana] Supabase no está configurado; no se pudo anotar a nadie");
    return Response.json({ ok: false, error: "sin_base" }, { status: 500 });
  }

  const { error } = await supabase.from("yana_avisos").insert({
    nombre,
    email: email || null,
    whatsapp: whatsapp || null,
    origen,
  });

  if (error) {
    // 23505: ya estaba anotada. Para quien escribe es lo mismo que haberse
    // anotado recién, así que se le dice que sí. Decirle «ya estás en la
    // lista» tampoco serviría de nada y confirmaría a un tercero que ese
    // correo está entre los suscriptores.
    if (error.code === "23505") return Response.json({ ok: true, repetido: true });
    console.error("[yana] no se pudo guardar el alta", error);
    return Response.json({ ok: false, error: "error_base" }, { status: 500 });
  }

  // Aviso a Yana, si algún día está configurado. Nunca bloquea la respuesta.
  const avisarA = (process.env.YANA_NOTIFY_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (RESEND_API_KEY && avisarA.length) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.YANA_NOTIFY_FROM || "Art & Soul <onboarding@resend.dev>",
          to: avisarA,
          subject: `Alguien quiere que le avises: ${nombre}`,
          text: [
            `${nombre} pidió que le avises de la próxima subasta y de obras nuevas.`,
            email ? `Correo: ${email}` : null,
            whatsapp ? `WhatsApp: ${whatsapp}` : null,
            `Desde: ${origen}`,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
        cache: "no-store",
      });
    } catch (e) {
      console.warn("[yana] no se pudo enviar el aviso por correo", e);
    }
  }

  return Response.json({ ok: true });
}
