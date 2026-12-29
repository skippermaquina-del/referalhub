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
      // Las dos al cuadrado, y eso es lo que hace que parezca polvo y no
      // puntos. Elevar un azar entre 0 y 1 al cuadrado amontona casi todos
      // los valores abajo y deja unos pocos arriba: así la mayoría de los
      // granos se quedan cerca del ala y se apagan enseguida, y unos pocos
      // llegan lejos y duran. Resultado: un soplo denso donde el ala lo
      // suelta, que se va aclarando. Con el azar plano, cada grano viajaba
      // una distancia parecida y la estela salía pareja de punta a punta:
      // lunares espaciados, no polvo.
      const angulo = Math.random() * Math.PI * 2;
      const dist = 7 + Math.random() ** 2 * 47;
      const vida = 650 + Math.random() ** 2 * 1700;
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

      const giro = Math.max(-24, Math.min(24, -dx * 0.7));
      if (rotor.current) {
        const vaiven = Math.max(-6, Math.min(6, -dy * 0.25));
        rotor.current.style.transform = `rotate(${giro}deg) translateY(${vaiven}px)`;
      }

      const velocidad = Math.abs(dx) + Math.abs(dy);
      // Cada 70 ms y no cada 45: ahora cada grano vive hasta dos segundos y
      // medio en vez de uno, así que al ritmo anterior habría el doble de
      // partículas vivas a la vez. Flotando más tiempo, hace falta soltar
      // menos para que la estela se vea igual de poblada.
      if (activo && velocidad > 1.2 && now - ultimaChispa > 58) {
        ultimaChispa = now;
        // El polvo se desprende de las alas, que es donde está el movimiento.
        // Antes salía de debajo de la cola, y un reguero que sale por atrás y
        // por abajo de un animal se lee como lo que el crítico dijo.
        // La zona la saqué midiendo la imagen: separando por saturación las
        // plumas translúcidas del cuerpo iridiscente, el ala ocupa x 45-68,
        // y 7-34 del recuadro de 76x75. Cada grano sale de un punto al azar
        // de ese rectángulo, no de un punto fijo: un ala batiendo no suelta
        // todo desde el mismo sitio.
        const ax = 45 + Math.random() * 23;
        const ay = 7 + Math.random() * 27;
        // Y acompaña al giro del pájaro. `.yana-bird-rotor` rota sobre
        // 45% 45%, o sea (34.2, 33.75) del recuadro; aplico la misma vuelta
        // al punto de salida para que el polvo siga al ala cuando se inclina
        // en vez de quedar flotando donde el ala ya no está.
        const rad = (giro * Math.PI) / 180;
        const ox = ax - 34.2;
        const oy = ay - 33.75;
        const rx = ox * Math.cos(rad) - oy * Math.sin(rad) + 34.2;
        const ry = ox * Math.sin(rad) + oy * Math.cos(rad) + 33.75;
        // -2 y -14 son el desfase del recuadro respecto del puntero.
        const bx = x - 2 + rx;
        const by = y - 14 + ry;
        // Tres por emisión. Como ahora la mayoría dura poco y viaja poco,
        // soltar de a dos dejaba huecos: se veían los granos de a uno.
        chispa(bx, by);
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
