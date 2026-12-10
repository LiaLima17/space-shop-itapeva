import { faq } from "@/lib/data";

export default function Faq() {
  return (
    <section className="faq" id="faq" aria-label="Perguntas frequentes">
      <div className="container">
        <div className="section-head">
          <span className="kicker">FAQ</span>
          <h2>Perguntas frequentes</h2>
        </div>
        <div className="faq-lista">
          {faq.map((item) => (
            <details className="faq-item" key={item.pergunta}>
              <summary>
                {item.pergunta}
                <span className="sinal" aria-hidden="true" />
              </summary>
              <p>{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
