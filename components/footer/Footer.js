"use client";

import Link from "next/link";
import { useState } from "react";
import { loja, whatsappUrl } from "@/lib/data/loja";

export default function Footer() {
  const [segredo, setSegredo] = useState(false);
  return (
    <footer className="footer" id="contato">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/logo.png" alt="" width="58" height="58" />
        <strong>Space Shop</strong>
        <p>{loja.segmentos}</p>
        <p>Prévia conceito — produtos e campanhas são exemplos a confirmar com a loja.</p>
      </div>
      <div>
        <strong>Visite a loja</strong>
        <p>{loja.endereco}</p>
        <p>{loja.horario}</p>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Space Shop " + loja.endereco)}`} target="_blank" rel="noreferrer">Traçar rota →</a>
      </div>
      <div>
        <strong>Contato</strong>
        <p><a href={whatsappUrl("Oi! Vim pela prévia do site.")} target="_blank" rel="noreferrer">WhatsApp {loja.whatsappLabel}</a></p>
        <p><a href={loja.instagramUrl} target="_blank" rel="noreferrer">{loja.instagram}</a></p>
        <p><Link href="/vitrine">Vitrine</Link> · <Link href="/temas">Temas</Link> · <Link href="/consertos">Consertos</Link></p>
      </div>
      <button type="button" className="hidden-star" onClick={() => setSegredo(true)} aria-label="Estrela escondida">✦</button>
      {segredo && <p className="secret-note">Você achou a estrela escondida. Segredo 1 de 4.</p>}
    </footer>
  );
}
