"use client";

import { useEffect, useState } from "react";
import { ofertas } from "@/lib/data/categorias";
import { whatsappUrl } from "@/lib/data/loja";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Ofertas() {
  const [index, setIndex] = useState(0);
  const [pausado, setPausado] = useState(false);
  const oferta = ofertas[index];

  useEffect(() => {
    if (pausado) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ofertas.length), 4500);
    return () => clearInterval(id);
  }, [pausado]);

  return (
    <section className="section" id="ofertas" data-tema="space">
      <SectionHeading eyebrow="Destaques" titulo="Ofertas da órbita" texto="Campanhas exemplares para a prévia. Valores e disponibilidade a confirmar com a loja." />
      <article className="offer-panel" onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)}>
        <span className="badge badge-static">{oferta.selo}</span>
        <h3>{oferta.titulo}</h3>
        <p>{oferta.texto}</p>
        <a className="text-link" href={whatsappUrl(`Oi! Quero saber mais sobre: ${oferta.titulo}`)} target="_blank" rel="noreferrer">Perguntar no WhatsApp →</a>
      </article>
      <div className="carousel-controls">
        <button type="button" onClick={() => setIndex((index - 1 + ofertas.length) % ofertas.length)} aria-label="Oferta anterior">←</button>
        <span>{index + 1} / {ofertas.length}</span>
        <button type="button" onClick={() => setIndex((index + 1) % ofertas.length)} aria-label="Próxima oferta">→</button>
      </div>
    </section>
  );
}
