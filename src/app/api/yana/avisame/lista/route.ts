/**
 * La lista de avisos, para Yana.
 *
 * Es la única forma de ver quién se anotó: la tabla tiene RLS y la clave
 * pública del sitio sólo puede insertar, nunca leer. Acá se usa la clave de
 * servicio, que vive sólo en el servidor.
 *
 *   https://www.ysartofsoul.com/api/yana/avisame/lista?code=EL_CODIGO
 *
 * Devuelve un CSV que abre directo en Excel o en Google Sheets. Con
 * `&formato=json` devuelve JSON, por si algún día hay un panel.
 *
 * Sin `YANA_ADMIN_CODE` configurada en Vercel, responde 404: una ruta que no
 * se puede proteger es mejor que no exista.
 */

import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

/** Comparación en tiempo constante: que un código equivocado tarde lo mismo que uno casi correcto. */
function igual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let distinto = 0;
  for (let i = 0; i < a.length; i++) distinto |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return distinto === 0;
}

/** Una celda de CSV. El apóstrofo delante de = + - @ evita que Excel lo lea como fórmula. */
function celda(valor: string | null): string {
  const v = (valor ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ");
  const seguro = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${seguro.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const CODE = process.env.YANA_ADMIN_CODE;
  if (!CODE || !SUPABASE_URL || !SERVICE_KEY) {
    return new Response("Not found", { status: 404 });
  }

  const url = new URL(request.url);
  const code = url.searchParams.get("code") ?? "";
  if (!igual(code, CODE)) {
    return new Response("Not found", { status: 404 });
  }

  const db = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await db
    .from("yana_avisos")
    .select("created_at, nombre, email, whatsapp, origen, baja")
    .order("created_at", { ascending: false })
    .limit(5000);

  if (error) {
    console.error("[yana] no se pudo leer la lista", error);
    return Response.json({ ok: false, error: "error_base" }, { status: 500 });
  }

  const filas = data ?? [];

  if (url.searchParams.get("formato") === "json") {
    return Response.json({ ok: true, total: filas.length, filas });
  }

  const csv = [
    ["Fecha", "Nombre", "Correo", "WhatsApp", "Origen", "Baja"].join(","),
    ...filas.map((f) =>
      [
        // `hour12: false` a propósito: sin él salía «07:25» para un alta de
        // las 19:25, porque el formato de 12 horas de es-AR no imprime el
        // AM/PM. Una hora que miente por doce horas es peor que no ponerla.
        celda(
          new Date(f.created_at).toLocaleString("es-AR", {
            timeZone: "America/Argentina/Buenos_Aires",
            hour12: false,
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        ),
        celda(f.nombre),
        celda(f.email),
        celda(f.whatsapp),
        celda(f.origen),
        celda(f.baja ? "sí" : ""),
      ].join(","),
    ),
  ].join("\r\n");

  return new Response(`\uFEFF${csv}`, {
    headers: {
      // El BOM de arriba es para que Excel muestre bien los acentos.
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="avisos-yana-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
