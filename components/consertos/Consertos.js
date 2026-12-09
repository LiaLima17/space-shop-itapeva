import { whatsappUrl } from "@/lib/data/loja";
import SectionHeading from "@/components/ui/SectionHeading";

const servicos = ["Troca de tela", "Bateria", "Capas e películas", "Acessórios", "Avaliação do aparelho"];

export default function Consertos() {
  return (
    <section className="section" id="consertos">
      <SectionHeading eyebrow="Assistência" titulo="Consertos e cuidados" texto="Celular quebrou? Passa na loja ou chama no WhatsApp para avaliar." />
      <ul className="service-list">{servicos.map((s) => <li key={s}>{s}</li>)}</ul>
      <a className="btn btn-ghost" href={whatsappUrl("Oi! Preciso de conserto/avaliação do meu aparelho.")} target="_blank" rel="noreferrer">Pedir avaliação</a>
    </section>
  );
}
