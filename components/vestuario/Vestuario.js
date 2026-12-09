import { pecasVestuario } from "@/lib/data/produtos";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Vestuario({ limite }) {
  const pecas = limite ? pecasVestuario.slice(0, limite) : pecasVestuario;
  return (
    <section className="section" id="vestuario">
      <SectionHeading eyebrow="Geek & Piticas" titulo="Vestuário geek & space" texto="Peças conceito em fundo preto, dos temas anime ao universo espacial da loja." />
      <div className="product-grid">{pecas.map((p) => <ProductCard key={p.id} produto={p} />)}</div>
    </section>
  );
}
