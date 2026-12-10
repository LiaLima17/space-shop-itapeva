"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { colecoes, whatsappUrl } from "@/lib/data";

const SELOS = {
  "hello-kitty": "SANRIO",
  anime: "ANIME",
  games: "GAMES",
  celulares: "TECH",
  colecionaveis: "POP!",
};

// Carrossel de coleções: automático a cada 4,5 s, setas, dots,
// 3 por vez no desktop, 2 no tablet, 1 no celular, swipe com snap.
// Autoplay pausa com mouse em cima, foco, toque ou aba oculta.
export default function Collections() {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [visiveis, setVisiveis] = useState(3);

  const total = colecoes.length;
  const maxIndex = Math.max(0, total - visiveis);

  useEffect(() => {
    function medir() {
      const w = window.innerWidth;
      setVisiveis(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    }
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  const irPara = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track) return;
      const alvo = Math.max(0, Math.min(i, maxIndex));
      const cardW = track.clientWidth / visiveis;
      track.scrollTo({ left: alvo * cardW, behavior: "smooth" });
      setIndex(alvo);
    },
    [maxIndex, visiveis]
  );

  useEffect(() => {
    function onVis() {
      pausedRef.current = document.hidden ? true : pausedRef.current;
    }
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      // No celular não há autoplay: o usuário passa com o dedo.
      if (window.innerWidth <= 680) return;
      if (pausedRef.current || document.hidden) return;
      setIndex((atual) => {
        const proximo = atual >= maxIndex ? 0 : atual + 1;
        const track = trackRef.current;
        if (track) {
          const cardW = track.clientWidth / visiveis;
          track.scrollTo({ left: proximo * cardW, behavior: "smooth" });
        }
        return proximo;
      });
    }, 4500);
    return () => clearInterval(t);
  }, [maxIndex, visiveis]);

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    const cardW = track.clientWidth / visiveis;
    const i = Math.round(track.scrollLeft / cardW);
    setIndex(Math.max(0, Math.min(i, maxIndex)));
  }

  return (
    <section className="colecoes" id="colecoes" aria-label="Coleções">
      <div className="container">
        <div className="section-head">
          <span className="kicker">Coleções</span>
          <h2>Escolha seu universo</h2>
          <p>Toque em um universo e fale direto com a loja no WhatsApp.</p>
        </div>
        <div
          className="carousel"
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          onFocus={() => { pausedRef.current = true; }}
          onBlur={() => { pausedRef.current = false; }}
          onTouchStart={() => { pausedRef.current = true; }}
          onTouchEnd={() => { pausedRef.current = false; }}
        >
          <div className="carousel-track" ref={trackRef} onScroll={onScroll}>
            {colecoes.map((c) => (
              <a
                key={c.id}
                className={`colecao-card cor-${c.cor}`}
                href={whatsappUrl(c.mensagem)}
                target="_blank"
                rel="noreferrer"
              >
                <span className="colecao-selo" aria-hidden="true">{SELOS[c.id] || "✦"}</span>
                <h3>{c.titulo}</h3>
                <p>{c.descricao}</p>
                <span className="cta">CHAMAR NO WHATSAPP →</span>
              </a>
            ))}
          </div>
          <button className="carousel-btn prev" type="button" onClick={() => irPara(index - 1)} aria-label="Coleção anterior">←</button>
          <button className="carousel-btn next" type="button" onClick={() => irPara(index + 1)} aria-label="Próxima coleção">→</button>
          <div className="carousel-dots" role="tablist" aria-label="Páginas de coleções">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ir para a página ${i + 1} de coleções`}
                className={i === index ? "active" : ""}
                onClick={() => irPara(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
