"use client";

import { useState } from "react";
import { servicosAssistencia, whatsappUrl, mensagemEncomenda, MSG_AVALIACAO } from "@/lib/data";

// Encomendas #encomendas + Assistência #assistencia lado a lado.
// Enviar não salva nada: só abre o wa.me com a mensagem montada.
export default function OrdersAssist() {
  const [busca, setBusca] = useState("");

  function encomendar(e) {
    e.preventDefault();
    window.open(whatsappUrl(mensagemEncomenda(busca)), "_blank", "noopener");
  }

  return (
    <section className="dupla" aria-label="Encomendas e assistência">
      <div className="container dupla-grid">
        <div className="painel" id="encomendas">
          <h2>Encomendas</h2>
          <p className="sub">Não achou o que procurava? A gente encomenda para você.</p>
          <form onSubmit={encomendar}>
            <label htmlFor="encomenda-busca">O que você procura</label>
            <input
              id="encomenda-busca"
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="jogo de PS5, Funko do Naruto…"
              autoComplete="off"
            />
            <button className="btn btn-whats" type="submit" style={{ width: "100%" }}>
              Encomendar no WhatsApp
            </button>
          </form>
        </div>

        <div className="painel" id="assistencia">
          <h2>Assistência</h2>
          <p className="sub">Cuidado com o seu celular, direto na loja.</p>
          <ul className="lista-servicos">
            {servicosAssistencia.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <a
            className="btn btn-whats"
            style={{ width: "100%" }}
            href={whatsappUrl(MSG_AVALIACAO)}
            target="_blank"
            rel="noreferrer"
          >
            Pedir avaliação
          </a>
        </div>
      </div>
    </section>
  );
}
