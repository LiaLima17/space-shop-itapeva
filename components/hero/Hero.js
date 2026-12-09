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
    <section className="hero" data-tema="space">
      <div>
        <p className="eyebrow">Games · Geek · Celulares · Centro de Itapeva</p>
        <h1>Seu universo gamer &amp; geek em um só lugar</h1>
        <p className="hero-text">
          Consoles, jogos, celulares, acessórios, colecionáveis e camisetas Piticas —
          com atendimento rápido no WhatsApp e retirada na loja física.
        </p>
        <div className="hero-actions">
          <a className="btn btn-whats" href={whatsappUrl("Oi! Vim pela prévia do site da Space Shop.")} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
          <Link className="btn btn-ghost" href="/ofertas">Ver ofertas</Link>
        </div>
        <ul className="hero-meta">
          <li>★ {loja.avaliacao} nas avaliações públicas</li>
          <li>Autorizada Piticas</li>
          <li>{loja.horario}</li>
        </ul>
      </div>
      <div className="hero-card">
        <button type="button" className={`astronauta ${danca ? "dancando" : ""}`} onClick={astronautaClick} aria-label="Astronauta da Space Shop">
          <span aria-hidden="true">🧑‍🚀</span>
        </button>
        <p><strong>Não achou o que procurava?</strong><br />A gente encomenda pra você.</p>
      </div>
    </section>
  );
}
