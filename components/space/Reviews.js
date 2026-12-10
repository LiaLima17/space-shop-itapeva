import { avaliacoes, loja } from "@/lib/data";

export default function Reviews() {
  return (
    <section className="avaliacoes" aria-label="Avaliações">
      <div className="container">
        <div className="section-head">
          <span className="kicker">Avaliações</span>
          <h2>O que dizem por aí</h2>
        </div>
        <div className="nota">
          <b>{loja.avaliacao}</b>
          <div className="estrelas" aria-label="5 de 5 estrelas">★★★★★</div>
          <p>{loja.avaliacao} nas avaliações públicas</p>
        </div>
        <div className="grade-avaliacoes">
          {avaliacoes.map((a, i) => (
            <article className="avaliacao-card" key={i}>
              <div className="estrelas" aria-label="5 de 5 estrelas">★★★★★</div>
              <p>“{a.texto}”</p>
            </article>
          ))}
        </div>
        <p className="aviso">
          Os textos acima são exemplos para a prévia do site.
        </p>
      </div>
    </section>
  );
}
