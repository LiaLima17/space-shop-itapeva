import { loja } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#topo">
              <img src="/logo/logo.png" alt="Logo Space Shop" width="46" height="46" />
              <span>
                SPACE SHOP
                <small>ITAPEVA · SP</small>
              </span>
            </a>
            <p>
              Games, geek, celulares, acessórios, colecionáveis e presentes — tudo em um
              só lugar, no Centro de Itapeva.
            </p>
            <p>
              Prévia conceito do site: produtos, preços, campanhas e avaliações são
              exemplos e devem ser confirmados no WhatsApp da loja.
            </p>
          </div>
          <div>
            <h4>Onde estamos</h4>
            <ul>
              <li>{loja.endereco}</li>
              <li>
                <a href={loja.mapsUrl} target="_blank" rel="noreferrer">Como chegar →</a>
              </li>
              <li>{loja.horarioSemana}</li>
              <li>{loja.horarioSabado}</li>
            </ul>
          </div>
          <div>
            <h4>Fale com a loja</h4>
            <ul>
              <li>
                WhatsApp:{" "}
                <a href={`https://wa.me/${loja.whatsappNumero}`} target="_blank" rel="noreferrer">
                  {loja.whatsappLabel}
                </a>
              </li>
              <li>
                Instagram:{" "}
                <a href={loja.instagramUrl} target="_blank" rel="noreferrer">
                  {loja.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-base">
          Space Shop — Itapeva/SP · Prévia do site, sem carrinho de compras.
        </p>
      </div>
    </footer>
  );
}
