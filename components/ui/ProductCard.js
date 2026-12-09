import { whatsappUrl } from "@/lib/data/loja";

export default function ProductCard({ produto }) {
  return (
    <article className="product-card">
      <div className="product-media">
        {produto.imagem ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={produto.imagem} alt={produto.nome} loading="lazy" />
        ) : (
          <span className="product-placeholder" aria-hidden="true">✦</span>
        )}
        <span className="badge">Conceito</span>
      </div>
      <div className="product-body">
        <p className="product-type">{produto.tipo}</p>
        <h3>{produto.nome}</h3>
        {produto.descricao && <p>{produto.descricao}</p>}
        <p className="product-price">Consulte valor e disponibilidade</p>
        <a className="text-link" href={whatsappUrl(`Oi! Vi “${produto.nome}” na prévia do site e quero saber o valor.`)} target="_blank" rel="noreferrer">
          Perguntar no WhatsApp →
        </a>
      </div>
    </article>
  );
}
