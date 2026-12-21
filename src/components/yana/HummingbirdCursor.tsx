"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor colibrí: sigue al puntero con retardo, se inclina según la dirección
 * del movimiento y deja una estela de polvo dorado.
 *
 * Recuperado del sitio que la artista mantenía a mano, donde era parte de su
 * identidad. Solo aparece con ratón de verdad (`pointer: fine`) y nunca bajo
 * `prefers-reduced-motion`: en pantalla táctil no hay puntero al que seguir,
 * y un cursor propio esconde el del sistema.
 */
export function HummingbirdCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const rotor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodo = cursor.current;
    if (!fine || quieto || !nodo) return;

    document.body.classList.add("yana-has-pet");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let x = mx;
    let y = my;
    let activo = false;
    let ultimaChispa = 0;
    let raf = 0;

    const mover = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!activo) {
        x = mx;
        y = my;
        activo = true;
        nodo.setAttribute("data-active", "");
      }
    };
    const salir = () => nodo.removeAttribute("data-active");
    const entrar = () => {
      if (activo) nodo.setAttribute("data-active", "");
    };

    window.addEventListener("mousemove", mover, { passive: true });
    document.addEventListener("mouseleave", salir);
    document.addEventListener("mouseenter", entrar);

    const chispa = (px: number, py: number) => {
      const s = document.createElement("span");
      s.className = "yana-sparkle";
      s.style.setProperty("--yana-sx", `${Math.random() * 16 - 8}px`);
      s.style.left = `${px + Math.random() * 8 - 4}px`;
      s.style.top = `${py + Math.random() * 8 - 4}px`;
      document.body.appendChild(s);
      window.setTimeout(() => s.remove(), 900);
    };

    const tick = (now: number) => {
      const dx = mx - x;
      const dy = my - y;
      x += dx * 0.16;
      y += dy * 0.16;
      // El desfase pone la punta del pico sobre el puntero.
      nodo.style.transform = `translate(${x - 2}px,${y - 14}px)`;

      if (rotor.current) {
        const giro = Math.max(-24, Math.min(24, -dx * 0.7));
        const vaiven = Math.max(-6, Math.min(6, -dy * 0.25));
        rotor.current.style.transform = `rotate(${giro}deg) translateY(${vaiven}px)`;
      }

      const velocidad = Math.abs(dx) + Math.abs(dy);
      if (activo && velocidad > 1.2 && now - ultimaChispa > 45) {
        ultimaChispa = now;
        // La estela cae detrás de la cola, no sobre el pico.
        chispa(x + 58, y + 58);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", mover);
      document.removeEventListener("mouseleave", salir);
      document.removeEventListener("mouseenter", entrar);
      document.body.classList.remove("yana-has-pet");
      document.querySelectorAll(".yana-sparkle").forEach((s) => s.remove());
    };
  }, []);

  return (
    <div ref={cursor} className="yana-cursor-hummingbird" aria-hidden>
      <div ref={rotor} className="yana-bird-rotor">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/yana/colibri.png" alt="" className="yana-bird-img" />
      </div>
    </div>
  );
}
