"use client";

import { useEffect } from "react";

/**
 * El <html> lo arma el layout raíz, compartido por todos los sitios de la app,
 * y queda en inglés. Las páginas en español lo pasan a "es" al cargar, para la
 * traducción del navegador y los lectores de pantalla (el contenido ya va
 * marcado con lang="es").
 */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const html = document.documentElement;
    const previous = html.lang;
    html.lang = lang;
    return () => {
      html.lang = previous;
    };
  }, [lang]);
  return null;
}
