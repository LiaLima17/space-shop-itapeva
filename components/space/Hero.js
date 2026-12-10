"use client";

import { useEffect, useRef, useState } from "react";
import { loja, whatsappUrl, MSG_GENERICA, imagemTerra } from "@/lib/data";

// Hero #topo: órbita interativa que inclina em 3D com o mouse
// (perspective 900px, até ±20° rotateX/Y), parallax nos elementos
// e subida leve da órbita ao rolar. A LOGO FICA FORA do .orbit-tilt:
// o tilt inclina só a órbita/planetas — a logo nunca gira nem inclina.
// Marca d'água única "SPACE SHOP" (só no PC; some no celular).
export default function Hero() {
  const sectionRef = useRef(null);
  const tiltRef = useRef(null);
  const orbitWrapRef = useRef(null);
  const [scrollLift, setScrollLift] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        // A órbita sobe levemente ao rolar, só enquanto o hero está na tela.
        setScrollLift(y < window.innerHeight ? -Math.min(y * 0.06, 40) : -40);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function handleMouseMove(e) {
    const tilt = tiltRef.current;
    const section = sectionRef.current;
    if (!tilt || !section) return;
    // Sem tilt em telas de toque: no celular não há mouse e a órbita
    // nem aparece (some no mobile) — a logo fica reta de qualquer jeito.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = section.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tilt.style.transform = `rotateY(${(nx * 20).toFixed(2)}deg) rotateX(${(-ny * 20).toFixed(2)}deg)`;
    if (orbitWrapRef.current) {
      orbitWrapRef.current.style.transform = `translate(${(nx * 14).toFixed(1)}px, ${(ny * 10).toFixed(1)}px)`;
    }
  }

  function handleMouseLeave() {
    const tilt = tiltRef.current;
    if (tilt) tilt.style.transform = "rotateY(0deg) rotateX(0deg)";
    if (orbitWrapRef.current) orbitWrapRef.current.style.transform = "translate(0px, 0px)";
  }

  return (
    <section
      className="hero"
      id="topo"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-watermark" aria-hidden="true">SPACE SHOP</div>
      <div className="container hero-inner">
        <div>
          <p className="hero-eyebrow">Games · Geek · Celulares · Centro de Itapeva</p>
          <h1>
            Seu universo <span className="grad">gamer &amp; geek</span> em um só lugar
          </h1>
          <p className="lead">
            Games, consoles, celulares, colecionáveis e presentes no coração de Itapeva.
            Passe na loja: <strong>{loja.endereco}</strong>.
          </p>
          <div className="hero-actions">
            <a className="btn btn-whats" href={whatsappUrl(MSG_GENERICA)} target="_blank" rel="noreferrer">
              Chamar no WhatsApp
            </a>
            <a className="btn btn-ghost" href="#vitrine">Ver a vitrine</a>
          </div>

          {/* Só no celular: endereço e horários logo no começo, sem
              precisar rolar até o rodapé. Escondido no PC. */}
          <div className="hero-visita">
            <h2>Visite a loja</h2>
            <p><strong>{loja.endereco}</strong></p>
            <p>{loja.horarioSemana} · {loja.horarioSabado}</p>
            <div className="hero-visita-botoes">
              <a className="btn btn-whats" href={whatsappUrl(MSG_GENERICA)} target="_blank" rel="noreferrer">
                Chamar no WhatsApp
              </a>
              <a className="btn btn-ghost" href={loja.mapsUrl} target="_blank" rel="noreferrer">
                Como chegar
              </a>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <b><span className="star">★</span> {loja.avaliacao}</b>
              <span>avaliação pública</span>
            </div>
            <div className="stat">
              <b>{loja.frentes} frentes</b>
              <span>games · geek · celulares</span>
            </div>
            <div className="stat">
              <b>Centro</b>
              <span>{loja.enderecoCurto}, Itapeva/SP</span>
            </div>
            <div className="stat">
              <b>{loja.instagramHandle}</b>
              <span>no Instagram</span>
            </div>
          </div>
          <p className="hero-hint">Mova o mouse · a órbita reage</p>
        </div>

        <div className="orbit-stage">
          <div ref={orbitWrapRef} className="orbit-wrap" style={{ transform: `translateY(${scrollLift}px)`, transition: "transform 0.2s ease-out" }}>
            <div className="orbit-tilt" ref={tiltRef}>
              <div className="orbit-ring" />
              <div className="orbit-ring ring-2" />
              <div className="orbit-earth">
                <img src={imagemTerra} alt="Planeta Terra visto do espaço" width="810" height="810" />
              </div>
              <div className="orbit-spin" aria-hidden="true">
                <span className="orbit-planet p1" />
                <span className="orbit-planet p2" />
                <span className="orbit-planet p3" />
              </div>
              <span className="orbit-tag t1">PLAYER 1 · ITAPEVA</span>
              <span className="orbit-tag t2">ÓRBITA GEEK</span>
              <span className="orbit-tag t3">-24.09 · -49.02</span>
              <img
                className="astronaut astronaut-hero"
                src="/images/astronauta.png"
                alt="Astronauta da Space Shop acenando"
                width="190"
                height="255"
              />
            </div>
            {/* Logo FORA do .orbit-tilt: o tilt 3D gira a órbita, mas a
                logo fica reta e legível. O wrap só translada (sem
                rotação), então a logo acompanha a órbita sem entortar. */}
            <img className="orbit-logo" src="/logo/logo.png" alt="Logo Space Shop" width="74" height="74" />
          </div>
        </div>
      </div>
    </section>
  );
}
