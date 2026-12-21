"use client";

import { useEffect, useRef } from "react";

/**
 * Polvo dorado sobre la portada: partículas finas que suben despacio y
 * oscilan, con un brillo que late. Recuperado del sitio que la artista
 * mantenía a mano.
 *
 * Se dibuja en canvas, no con elementos del DOM, porque son hasta 160
 * partículas a 60 fps. Deja de pintar cuando la portada sale de pantalla y no
 * arranca bajo `prefers-reduced-motion`.
 */
export function GoldDust({ targetId }: { targetId: string }) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = lienzo.current;
    const zona = document.getElementById(targetId);
    if (!c || !zona) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    type Mota = { x: number; y: number; r: number; v: number; s: number; a: number };
    let motas: Mota[] = [];
    let W = 0;
    let H = 0;
    let visible = true;
    let raf = 0;

    const nacer = (enCualquierParte: boolean): Mota => ({
      x: Math.random() * W,
      y: enCualquierParte ? Math.random() * H : H + 10,
      r: Math.random() * 1.6 + 0.4,
      v: Math.random() * 0.25 + 0.08,
      s: Math.random() * 6.28,
      a: Math.random() * 0.5 + 0.25,
    });

    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = zona.clientWidth;
      H = zona.clientHeight;
      c.width = W * dpr;
      c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cuantas = Math.min(160, Math.round((W * H) / 9000));
      motas = Array.from({ length: cuantas }, () => nacer(true));
    };

    const observador = new IntersectionObserver((e) => {
      visible = e[0].isIntersecting;
    });
    observador.observe(zona);

    const tick = (t: number) => {
      if (visible) {
        ctx.clearRect(0, 0, W, H);
        ctx.shadowColor = "rgba(217,189,133,.8)";
        ctx.shadowBlur = 6;
        for (let i = 0; i < motas.length; i++) {
          const p = motas[i];
          p.y -= p.v;
          p.x += Math.sin(t / 3000 + p.s) * 0.15;
          if (p.y < -10) motas[i] = nacer(false);
          const m = motas[i];
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, 6.29);
          ctx.fillStyle = `rgba(217,189,133,${m.a * (0.6 + 0.4 * Math.sin(t / 900 + m.s))})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    medir();
    window.addEventListener("resize", medir);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observador.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, [targetId]);

  return (
    <canvas
      ref={lienzo}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
