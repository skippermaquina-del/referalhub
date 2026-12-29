"use client";

import { useEffect, useRef } from "react";

/**
 * Tres manchas difusas que derivan muy despacio detrás de todo el sitio: dos
 * doradas y una azul marino. Es lo que le daba fondo vivo a la página.
 *
 * Va fija y por debajo del contenido (z-index 0). Para que no tape nada,
 * yana.css eleva `main`, `header`, `footer` y `section` a z-index 1.
 */
export function Ambient() {
  return (
    <div className="yana-ambient" aria-hidden>
      <span />
      <span />
      <span />
    </div>
  );
}

/**
 * Inclinación 3D al pasar el puntero: la tarjeta gira unos grados siguiendo la
 * posición del ratón. Se engancha a cualquier elemento con `.yana-tilt`, así
 * que las tarjetas no necesitan ser componentes cliente.
 */
export function TiltCards() {
  const montado = useRef(false);

  useEffect(() => {
    if (montado.current) return;
    montado.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tarjetas = Array.from(document.querySelectorAll<HTMLElement>(".yana-tilt"));
    const limpiezas: Array<() => void> = [];

    for (const tarjeta of tarjetas) {
      const mover = (e: PointerEvent) => {
        const r = tarjeta.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 9;
        tarjeta.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.015)`;
      };
      const salir = () => {
        tarjeta.style.transform = "";
      };
      tarjeta.addEventListener("pointermove", mover);
      tarjeta.addEventListener("pointerleave", salir);
      limpiezas.push(() => {
        tarjeta.removeEventListener("pointermove", mover);
        tarjeta.removeEventListener("pointerleave", salir);
        tarjeta.style.transform = "";
      });
    }

    return () => limpiezas.forEach((f) => f());
  }, []);

  return null;
}
