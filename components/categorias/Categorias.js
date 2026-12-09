"use client";

import Link from "next/link";
import { categorias } from "@/lib/data/categorias";
import SectionHeading from "@/components/ui/SectionHeading";
import TornDivider from "@/components/ui/TornDivider";

export default function Categorias() {
  return (
    <section className="section categories-band" id="categorias">
      <TornDivider />
      <SectionHeading eyebrow="A loja inteira" titulo="Explore por categoria" texto="A Space Shop vende de tudo um pouco geek — por isso a vitrine é organizada por frentes, não por um tema só." />
      <div className="category-grid">
        {categorias.map((c) => (
          <Link key={c.id} href={`/vitrine?categoria=${c.id}`} className="category-card">
            <span className="category-orbit" aria-hidden="true">✦</span>
            <strong>{c.nome}</strong>
            <small>{c.descricao}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}
