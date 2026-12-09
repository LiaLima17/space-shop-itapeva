"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { produtos } from "@/lib/data/produtos";
import { categorias } from "@/lib/data/categorias";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Vitrine({ limite }) {
  const params = useSearchParams();
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState(params.get("categoria") || "todas");

  const filtrados = useMemo(() => {
    const lista = produtos.filter((p) =>
      (categoria === "todas" || p.categoria === categoria) &&
      p.nome.toLowerCase().includes(busca.toLowerCase())
    );
    return limite ? lista.slice(0, limite) : lista;
  }, [busca, categoria, limite]);

  return (
    <section className="section" id="vitrine">
      <SectionHeading eyebrow="Vitrine" titulo="Destaques da loja" texto="Produtos exemplares da prévia, sempre com consulta de valor e disponibilidade no WhatsApp." />
      <div className="filters">
        <label>
          <span className="sr-only">Buscar produto</span>
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar produto…" />
        </label>
        <div className="filter-pills">
          <button type="button" className={categoria === "todas" ? "active" : ""} onClick={() => setCategoria("todas")}>Todas</button>
          {categorias.map((c) => (
            <button key={c.id} type="button" className={categoria === c.id ? "active" : ""} onClick={() => setCategoria(c.id)}>{c.nome}</button>
          ))}
        </div>
      </div>
      {filtrados.length ? (
        <div className="product-grid">{filtrados.map((p) => <ProductCard key={p.id} produto={p} />)}</div>
      ) : (
        <p className="empty">Nada por aqui com esse filtro. Tenta outra busca — ou encomenda no WhatsApp.</p>
      )}
    </section>
  );
}
