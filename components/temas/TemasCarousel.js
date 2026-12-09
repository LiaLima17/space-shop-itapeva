"use client";

import { useEffect, useState } from "react";
import { temas } from "@/lib/data/temas";
import { whatsappUrl } from "@/lib/data/loja";
import { useTema } from "@/components/ui/ThemeProvider";
import SectionHeading from "@/components/ui/SectionHeading";

export default function TemasCarousel() {
  const [index, setIndex] = useState(0);
  const [pausado, setPausado] = useState(false);
  const { setTemaId } = useTema();
  const tema = temas[index];

  function go(i) {
    const next = (i + temas.length) % temas.length;
    setIndex(next);
    setTemaId(temas[next].id);
  }

  useEffect(() => {
    if (pausado) return;
    const id = setInterval(() => go(index + 1), 5000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, pausado]);

  return (
    <section className="section" id="temas">
      <SectionHeading eyebrow="Coleções" titulo="Carrossel de temas" texto="Cada universo muda a cor da cena. O restante da página continua clean, com o tema como acento." />
      <div className="theme-pills" role="tablist" aria-label="Temas">
        {temas.map((t, i) => (
          <button key={t.id} type="button" role="tab" aria-selected={i === index} className={i === index ? "active" : ""} onClick={() => go(i)}>
            {t.icones[0] && /* eslint-disable-next-line @next/next/no-img-element */ <img src={t.icones[0]} alt="" width="22" height="22" />}
            {t.nome}
          </button>
        ))}
      </div>
      <article
        className="theme-panel"
        style={{ background: tema.cor, color: tema.texto }}
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
      >
        <div>
          <p className="eyebrow" style={{ color: tema.acento }}>Tema</p>
          <h3>{tema.nome}</h3>
          <p>{tema.descricao}</p>
          <ul>{tema.produtos.map((p) => <li key={p}>{p}</li>)}</ul>
          <a className="btn" style={{ background: tema.texto, color: tema.cor }} href={whatsappUrl(`Oi! Quero ver produtos do tema ${tema.nome}.`)} target="_blank" rel="noreferrer">
            Ver no WhatsApp
          </a>
        </div>
        <div className="theme-icons" aria-hidden="true">
          {tema.icones.length
            ? tema.icones.map((src) => /* eslint-disable-next-line @next/next/no-img-element */ <img key={src} src={src} alt="" />)
            : <span className="theme-symbol">✦</span>}
        </div>
      </article>
      <div className="carousel-controls">
        <button type="button" onClick={() => go(index - 1)} aria-label="Tema anterior">←</button>
        <span>{index + 1} / {temas.length}</span>
        <button type="button" onClick={() => go(index + 1)} aria-label="Próximo tema">→</button>
        <button type="button" onClick={() => setPausado(!pausado)}>{pausado ? "Retomar" : "Pausar"}</button>
      </div>
    </section>
  );
}
