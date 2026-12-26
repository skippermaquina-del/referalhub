"use client";

import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  /** Cuánto se retrasa la capa respecto al scroll. 0.1–0.3 da un parallax sutil. */
  strength?: number;
  className?: string;
};

/**
 * Desplaza su contenido más lento que el scroll de la página — el parallax
 * clásico de fondo. El contenedor debe ser más grande que el área visible
 * (ver usos: alto 120–130% y offset negativo) para que el desplazamiento no
 * deje huecos. Se apaga con prefers-reduced-motion.
 */
export function Parallax({ children, strength = 0.25, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    const parent = node?.parentElement;
    if (!node || !parent) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = parent.getBoundingClientRect();
        // Cero cuando el elemento está centrado en pantalla: así se mueve lo
        // mismo hacia arriba que hacia abajo en vez de acumular hacia un lado.
        const desdeElCentro = rect.top - (window.innerHeight - rect.height) / 2;
        // Lo que sobra de imagen por arriba y por abajo. Pasarse de aquí es
        // justo lo que dejaba una franja vacía en el borde de la tarjeta.
        const holgura = Math.max(0, (node.offsetHeight - parent.clientHeight) / 2);
        // Recorrido del elemento, de entrar por abajo a salir por arriba. Si
        // `strength` gastaría la holgura antes de tiempo, se rebaja a la que
        // cabe: así el movimiento es continuo en vez de frenar de golpe.
        const mitadDelRecorrido = (window.innerHeight + rect.height) / 2;
        const fuerza = Math.min(strength, holgura / Math.max(1, mitadDelRecorrido));
        const y = Math.max(-holgura, Math.min(holgura, desdeElCentro * fuerza));
        node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [strength]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
