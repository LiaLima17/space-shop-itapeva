import { categorias, whatsappUrl } from "@/lib/data";

export default function Categories() {
  return (
    <section className="categorias" id="categorias" aria-label="Categorias">
      <div className="container">
        <div className="section-head">
          <span className="kicker">Categorias</span>
          <h2>Explore por categoria</h2>
          <p>Do jogo ao presente geek — tudo em um só lugar no Centro.</p>
        </div>
        <div className="grade-categorias">
          {categorias.map((c) => (
            <a
              key={c.numero + c.titulo}
              className="categoria-card"
              href={c.tipo === "whatsapp" ? whatsappUrl(c.mensagem) : c.ancora}
              {...(c.tipo === "whatsapp" ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <span className="num">{c.numero}</span>
              <h3>{c.titulo}</h3>
              <p>{c.descricao}</p>
              <span className="vai">{c.tipo === "whatsapp" ? "CHAMAR NO WHATSAPP →" : "IR PARA A SEÇÃO →"}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
