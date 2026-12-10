"use client";

import { useEffect, useRef, useState } from "react";
import { campanha, produtos, filtros, whatsappUrl } from "@/lib/data";

// Vitrine #vitrine: carrossel de ofertas (1 slide por vez, 5 slides,
// automático a cada 5,2 s, setas, dots, swipe, pausa com hover/foco/
// toque/aba oculta) + filtros + grade de 6 produtos.
const slides = [{ id: "campanha", tipo: "campanha" }, ...produtos.slice(0, 4).map((p) => ({ id: p.id, tipo: "produto", produto: p }))];

export default function Vitrine() {
  const [slide, setSlide] = useState(0);
  const [filtro, setFiltro] = useState("Tudo");
  const pausedRef = useRef(false);
  const touchXRef = useRef(null);
  const slideRef = useRef(slide);
  slideRef.current = slide;

  const total = slides.length;

  const irPara = (i) => setSlide(((i % total) + total) % total);

  useEffect(() => {
    const t = setInterval(() => {
      // No celular não há autoplay: o usuário passa com o dedo.
      if (window.innerWidth <= 680) return;
      if (pausedRef.current || document.hidden) return;
      irPara(slideRef.current + 1);
    }, 5200);
    return () => clearInterval(t);
  }, [total]);

  function onTouchStart(e) {
    pausedRef.current = true;
    touchXRef.current = e.touches[0].clientX;
  }
  function onTouchEnd(e) {
    pausedRef.current = false;
    if (touchXRef.current == null) return;
    const dx = e.changedTouches[0].clientX - touchXRef.current;
    if (Math.abs(dx) > 50) irPara(slideRef.current + (dx < 0 ? 1 : -1));
    touchXRef.current = null;
  }

  function brilhoSegueMouse(e) {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  const visiveis = filtro === "Tudo" ? produtos : produtos.filter((p) => p.categoria === filtro);

  return (
    <section className="vitrine" id="vitrine" aria-label="Vitrine de ofertas">
      <div className="container">
        <div className="section-head">
          <span className="kicker">Vitrine</span>
          <h2>Ofertas da órbita</h2>
          <p>Preços e campanhas de exemplo — confirme disponibilidade no WhatsApp.</p>
        </div>

        <div
          className="vitrine-stage"
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          onFocus={() => { pausedRef.current = true; }}
          onBlur={() => { pausedRef.current = false; }}
        >
          <img
            className="astronaut astronaut-mini"
            src="/images/astronauta.png"
            alt=""
            aria-hidden="true"
            width="110"
            height="147"
          />
          <div
            className="vitrine-track-wrap"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="vitrine-track"
              style={{ transform: `translateX(-${slide * 100}%)` }}
              aria-live="polite"
            >
              {slides.map((s) =>
                s.tipo === "campanha" ? (
                  <article className="vitrine-slide campanha" key={s.id}>
                    <div>
                      <span className="campanha-kicker">Campanha da semana</span>
                      <h3>{campanha.titulo}</h3>
                      <p className="slide-desc">{campanha.subtitulo}</p>
                      <p className="slide-desc">{campanha.texto}</p>
                      <a className="btn btn-whats" href={whatsappUrl(campanha.mensagem)} target="_blank" rel="noreferrer">
                        Perguntar no WhatsApp
                      </a>
                    </div>
                    <div>
                      <p className="slide-desc" style={{ fontSize: "1.05rem" }}>
                        Jogos de PS5, PS4 e Nintendo Switch em mídia física, prontos para
                        levar na hora — e para colecionar na prateleira.
                      </p>
                    </div>
                  </article>
                ) : (
                  <article className="vitrine-slide" key={s.id}>
                    <img
                      className="slide-img"
                      src={s.produto.imagem}
                      alt={s.produto.imagemAlt}
                      loading="lazy"
                    />
                    <div>
                      <span className="selo-oferta">Oferta</span>
                      <h3>{s.produto.nome}</h3>
                      <p className="slide-desc">{s.produto.descricao}</p>
                      <div className="preco-linha">
                        <span className="preco-antigo">{s.produto.precoAntigo}</span>
                        <span className="preco-desconto">{s.produto.desconto}</span>
                      </div>
                      <div className="preco">{s.produto.preco}</div>
                      <p className="parcela">{s.produto.parcela}</p>
                      <a className="btn btn-whats" href={whatsappUrl(s.produto.mensagem)} target="_blank" rel="noreferrer">
                        Pedir no WhatsApp
                      </a>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
          <button className="carousel-btn prev" type="button" onClick={() => irPara(slide - 1)} aria-label="Oferta anterior">←</button>
          <button className="carousel-btn next" type="button" onClick={() => irPara(slide + 1)} aria-label="Próxima oferta">→</button>
          <div className="carousel-dots" role="tablist" aria-label="Slides de ofertas">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === slide}
                aria-label={`Ir para a oferta ${i + 1}`}
                className={i === slide ? "active" : ""}
                onClick={() => irPara(i)}
              />
            ))}
          </div>
        </div>

        <div className="filtros" role="group" aria-label="Filtrar produtos por categoria">
          {filtros.map((f) => (
            <button
              key={f}
              type="button"
              className="filtro-chip"
              aria-pressed={filtro === f}
              onClick={() => setFiltro(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grade-produtos">
          {visiveis.map((p) => (
            <article className="produto-card" key={p.id} onMouseMove={brilhoSegueMouse}>
              <div className="foto">
                <img src={p.imagem} alt={p.imagemAlt} loading="lazy" />
                {p.desconto && <span className="selo-oferta">Oferta</span>}
              </div>
              <div className="corpo">
                <h3>{p.nome}</h3>
                <p className="desc">{p.descricao}</p>
                {p.precoAntigo && (
                  <div className="preco-linha">
                    <span className="preco-antigo">{p.precoAntigo}</span>
                    <span className="preco-desconto">{p.desconto}</span>
                  </div>
                )}
                <div className="preco">{p.preco.startsWith("a partir") ? <><small>a partir de </small>R$ 899,90</> : p.preco}</div>
                <p className="parcela">{p.parcela}</p>
                <a className="btn btn-whats" href={whatsappUrl(p.mensagem)} target="_blank" rel="noreferrer">
                  Pedir no WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="aviso-previa">
          Os produtos, preços e campanhas desta página são exemplos de prévia e devem ser
          confirmados no WhatsApp da loja.
        </p>
      </div>
    </section>
  );
}
