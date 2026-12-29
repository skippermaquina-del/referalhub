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

    /* Polvo, no goteo. Antes cada partícula era un círculo opaco de 7 px, y
       todas eran iguales, salían del mismo punto y caían 22 px en línea
       recta: veinte bolitas por segundo bajando de la cola. Lo que hace que
       algo se lea como polvo es lo contrario: granos chicos y de tamaños
       distintos, translúcidos, que se dispersan en cualquier dirección y se
       apagan a destiempo. El sesgo es hacia arriba porque el polvo suspendido
       flota antes de perderse; si baja, la vista lo lee como caída. */
    const chispa = (px: number, py: number) => {
      const s = document.createElement("span");
      s.className = "yana-sparkle";
      // Flota, no cae. El recorrido es largo y el tiempo también: un grano de
      // polvo no se desploma, se va con el aire. El término de arriba es un
      // empuje constante en contra del peso, bastante más fuerte que la
      // dispersión misma, así que la nube entera sube despacio mientras se
      // abre. El `vaiven` curva el camino: en línea recta parecería disparado.
      const angulo = Math.random() * Math.PI * 2;
      const dist = 16 + Math.random() * 38;
      const vida = 1400 + Math.random() * 1100;
      s.style.setProperty("--yana-tam", `${(1.1 + Math.random() * 2.3).toFixed(2)}px`);
      s.style.setProperty("--yana-dx", `${(Math.cos(angulo) * dist).toFixed(1)}px`);
      s.style.setProperty(
        "--yana-dy",
        `${(Math.sin(angulo) * dist * 0.7 - (16 + Math.random() * 30)).toFixed(1)}px`,
      );
      s.style.setProperty("--yana-vaiven", `${(Math.random() * 16 - 8).toFixed(1)}px`);
      s.style.setProperty("--yana-vida", `${Math.round(vida)}ms`);
      s.style.setProperty("--yana-op", (0.55 + Math.random() * 0.3).toFixed(2));
      s.style.left = `${px + Math.random() * 11 - 5.5}px`;
      s.style.top = `${py + Math.random() * 11 - 5.5}px`;
      document.body.appendChild(s);
      window.setTimeout(() => s.remove(), vida);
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
      // Cada 70 ms y no cada 45: ahora cada grano vive hasta dos segundos y
      // medio en vez de uno, así que al ritmo anterior habría el doble de
      // partículas vivas a la vez. Flotando más tiempo, hace falta soltar
      // menos para que la estela se vea igual de poblada.
      if (activo && velocidad > 1.2 && now - ultimaChispa > 70) {
        ultimaChispa = now;
        // Detrás de la cola, y además corrido en contra del movimiento: el
        // polvo queda donde el colibrí estuvo, no pegado a un punto fijo de
        // su cuerpo. Antes salía siempre del mismo sitio fuera a donde fuera,
        // que es lo que lo delataba como un surtidor.
        const v = Math.hypot(dx, dy) || 1;
        const bx = x + 58 - (dx / v) * 7;
        const by = y + 58 - (dy / v) * 7;
        // Dos granos por emisión en vez de uno: con partículas así de chicas,
        // una sola cada 45 ms no se lee como estela, se lee como parpadeo.
        chispa(bx, by);
        chispa(bx, by);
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
