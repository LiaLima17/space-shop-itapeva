"use client";

import Link from "next/link";
import { categorias } from "@/lib/data/categorias";

const simbolos = ["◉", "✦", "▣", "◎", "★", "◆", "✚"];

export default function Categorias() {
  return (
    <section className="categories-band" id="categorias">
      <div className="categories-inner">
        <p className="eyebrow eyebrow-dark">A loja inteira</p>
        <h2>Explore por categoria</h2>
        <p className="section-text section-text-dark">A Space Shop vende de tudo um pouco geek — por isso a vitrine é organizada por frentes, não por um tema só.</p>
        <div className="category-grid">
          {categorias.map((c, i) => (
            <Link key={c.id} href={`/vitrine?categoria=${c.id}`} className="category-card">
              <span className="category-circle" aria-hidden="true">{simbolos[i]}</span>
              <strong>{c.nome}</strong>
              <small>{c.descricao}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
