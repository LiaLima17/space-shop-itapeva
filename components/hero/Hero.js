"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { loja, whatsappUrl } from "@/lib/data/loja";

export default function Hero() {
  const [danca, setDanca] = useState(false);
  const cliques = useRef(0);
  function astronautaClick() {
    cliques.current += 1;
    if (cliques.current >= 3) { setDanca(true); setTimeout(() => setDanca(false), 1800); }
  }
  return (
    <>
      <section className="hero" data-tema="space">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span aria-hidden="true" /> Games · Geek · Celulares · Centro de Itapeva</p>
          <h1>Seu universo <span className="title-gamer">gamer</span> &amp; <span className="title-geek">geek</span> em um só lugar</h1>
          <p className="hero-text">
            Consoles, jogos, celulares, acessórios, colecionáveis e camisetas
            Piticas — com atendimento rápido no WhatsApp e retirada na loja
            física, na Rua Mario Prandini, 372.
          </p>
          <div className="hero-actions">
            <a className="btn btn-whats" href={whatsappUrl("Oi! Vim pela prévia do site da Space Shop.")} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
            <Link className="btn btn-ghost" href="/#ofertas">Ver ofertas <span aria-hidden="true">↓</span></Link>
          </div>
          <ul className="hero-meta">
            <li><span className="stars" aria-hidden="true">★★★★★</span> <strong>{loja.avaliacao}</strong> nas avaliações públicas</li>
            <li>Autorizada <strong>Piticas</strong></li>
            <li>{loja.horario}</li>
          </ul>
        </div>
        <div className="hero-art">
          <span className="sticker sticker-player">Player 1 · Itapeva</span>
          <span className="sticker sticker-novidades">Novidades<br />toda semana</span>
          <button type="button" className={`hero-frame ${danca ? "dancando" : ""}`} onClick={astronautaClick} aria-label="Astronauta gamer da Space Shop">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero.webp" alt="Astronauta gamer roxo e rosa segurando um controle, cercado de planetas" />
          </button>
          <div className="hero-card">
            <strong>Não achou o que procurava?</strong>
            <p>A gente encomenda pra você. Manda o nome do jogo, console ou colecionável no WhatsApp.</p>
          </div>
        </div>
      </section>
      <div className="stats-strip" aria-label="Resumo da loja">
        <div><strong>{loja.avaliacao} ★</strong><span>avaliação pública da loja</span></div>
        <div><strong>7 frentes</strong><span>games, geek, celular e serviços</span></div>
        <div><strong>Centro</strong><span>Rua Mario Prandini, 372</span></div>
        <div><strong>{loja.instagram}</strong><span>novidades no Instagram</span></div>
      </div>
    </>
  );
}
