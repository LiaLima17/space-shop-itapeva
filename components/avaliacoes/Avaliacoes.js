import { avaliacoes } from "@/lib/content/site";
import { loja } from "@/lib/data/loja";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Avaliacoes() {
  return (
    <section className="section" id="avaliacoes">
      <SectionHeading eyebrow="Confiança" titulo={`${loja.avaliacao} nas avaliações públicas`} texto="Textos exemplificados para a prévia, a partir da reputação pública da loja." />
      <div className="review-grid">
        {avaliacoes.map(([texto, autor]) => (
          <blockquote key={texto}><p>★★★★★</p><p>{texto}</p><footer>{autor}</footer></blockquote>
        ))}
      </div>
    </section>
  );
}
