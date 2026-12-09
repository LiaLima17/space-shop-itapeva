import { faq } from "@/lib/content/site";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Faq() {
  return (
    <section className="section" id="faq">
      <SectionHeading eyebrow="Dúvidas" titulo="Perguntas frequentes" />
      <div className="faq-list">
        {faq.map(([pergunta, resposta]) => (
          <details key={pergunta}><summary>{pergunta}</summary><p>{resposta}</p></details>
        ))}
      </div>
    </section>
  );
}
