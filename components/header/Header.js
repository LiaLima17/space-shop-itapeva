"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { loja, whatsappUrl } from "@/lib/data/loja";

const links = [
  ["Temas", "/temas"], ["Ofertas", "/ofertas"], ["Vitrine", "/vitrine"],
  ["Vestuário", "/vestuario"], ["Consertos", "/consertos"], ["Contato", "/contato"],
];

export default function Header() {
  const cliques = useRef(0);
  const [ufo, setUfo] = useState(false);

  function logoClick() {
    cliques.current += 1;
    if (cliques.current >= 5) {
      cliques.current = 0;
      setUfo(true);
      setTimeout(() => setUfo(false), 2600);
    }
  }

  return (
    <>
      <p className="preview-bar"><strong>Prévia</strong> Conceito visual do site — produtos e campanhas são exemplos a confirmar com a loja.</p>
      <header className="header">
        <Link href="/" className="brand" onClick={logoClick} aria-label="Space Shop — início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/logo.png" alt="" width="46" height="46" />
          <span><strong>SPACE SHOP</strong><small>{loja.cidade}</small></span>
        </Link>
        <nav aria-label="Navegação principal">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <a className="btn btn-whats" href={whatsappUrl("Oi! Vim pela prévia do site da Space Shop.")} target="_blank" rel="noreferrer">WhatsApp</a>
      </header>
      {ufo && <div className="ufo" aria-hidden="true">🛸</div>}
    </>
  );
}
