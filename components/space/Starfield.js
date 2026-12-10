"use client";

import { useEffect, useRef } from "react";

// Fundo espacial fixo: até 170 estrelas cintilantes (brancas, azuis e douradas)
// com parallax ao mouse e à rolagem, estrela cadente a cada ~5–11 s (após 4 s)
// e brilho azul/roxo de 560 px que segue o cursor.
// prefers-reduced-motion desliga as animações (estrelas estáticas).
export default function Starfield() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // No celular o fundo de estrelas some (CSS) — nem liga o loop
    // de animação nem os listeners de mouse/scroll. Só no PC.
    if (window.matchMedia("(max-width: 680px)").matches) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let stars = [];
    let w = 0;
    let h = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let scrollY = 0;
    let shooting = null;
    let nextShootAt = performance.now() + 4000;

    const CORES = ["#ffffff", "#cfe4ff", "#ffd98a"];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(170, Math.max(60, Math.floor((w * h) / 9000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + Math.random() * 1.4,
        depth: 0.3 + Math.random() * 0.7,
        base: 0.35 + Math.random() * 0.6,
        speed: 0.4 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        cor: CORES[Math.floor(Math.random() * CORES.length)],
      }));
      if (reduced) draw(performance.now());
    }

    function draw(now) {
      ctx.clearRect(0, 0, w, h);
      const px = (mouseX - 0.5) * 24;
      const py = (mouseY - 0.5) * 24;
      for (const s of stars) {
        const tw = reduced ? s.base : s.base * (0.55 + 0.45 * Math.sin(now / 1000 * s.speed + s.phase));
        const x = s.x - px * s.depth;
        const y = s.y - py * s.depth - scrollY * 0.12 * s.depth;
        ctx.globalAlpha = Math.max(0.05, Math.min(1, tw));
        ctx.fillStyle = s.cor;
        ctx.beginPath();
        ctx.arc(((x % w) + w) % w, ((y % h) + h) % h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (shooting) {
        const p = (now - shooting.start) / shooting.dur;
        if (p >= 1) {
          shooting = null;
        } else {
          const sx = shooting.x + shooting.vx * p;
          const sy = shooting.y + shooting.vy * p;
          const grad = ctx.createLinearGradient(sx, sy, sx - shooting.vx * 0.12, sy - shooting.vy * 0.12);
          grad.addColorStop(0, "rgba(255,255,255,0.95)");
          grad.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - shooting.vx * 0.12, sy - shooting.vy * 0.12);
          ctx.stroke();
        }
      }
    }

    function loop(now) {
      draw(now);
      if (!shooting && now >= nextShootAt) {
        const ang = Math.PI * (0.15 + Math.random() * 0.2);
        const speed = 500 + Math.random() * 400;
        shooting = {
          x: w * (0.15 + Math.random() * 0.7),
          y: h * Math.random() * 0.35,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          start: now,
          dur: 900 + Math.random() * 400,
        };
        nextShootAt = now + 5000 + Math.random() * 6000;
      }
      raf = requestAnimationFrame(loop);
    }

    function onMouse(e) {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    }

    function onScroll() {
      scrollY = window.scrollY;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="starfield" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="cursor-glow" ref={glowRef} />
    </div>
  );
}
