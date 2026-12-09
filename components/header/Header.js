"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { loja, whatsappUrl } from "@/lib/data/loja";

const links = [
  ["Temas", "/#temas"], ["Ofertas", "/#ofertas"], ["Categorias", "/#categorias"],
  ["Vitrine", "/#vitrine"], ["Vestuário", "/#vestuario"], ["Encomendas", "/#encomendas"],
  ["Consertos", "/#consertos"], ["Visite a loja", "/#contato"],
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
      <p className="preview-bar">
        <strong>Prévia</strong>
        <span>Conceito visual do site — criado para apresentação à Space Shop. Produtos, preços e campanhas são exemplos de vitrine e devem ser confirmados com a loja.</span>
      </p>
      <header className="header">
        <Link href="/" className="brand" onClick={logoClick} aria-label="Space Shop — início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/logo.png" alt="" width="54" height="54" />
          <span><strong>SPACE<em>SHOP</em></strong><small>{loja.cidade}</small></span>
        </Link>
        <nav aria-label="Navegação principal">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <a className="btn btn-whats" href={whatsappUrl("Oi! Vim pela prévia do site da Space Shop.")} target="_blank" rel="noreferrer">WhatsApp da loja</a>
      </header>
      {ufo && <div className="ufo" aria-hidden="true">🛸</div>}
    </>
  );
}
