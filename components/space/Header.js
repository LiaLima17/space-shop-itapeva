import { loja, whatsappUrl, MSG_GENERICA } from "@/lib/data";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <a className="brand" href="#topo">
          <img src="/logo/logo.png" alt="Logo Space Shop" width="46" height="46" />
          <span>
            SPACE SHOP
            <small>ITAPEVA · SP</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#colecoes">Coleções</a>
          <a href="#vitrine">Vitrine</a>
          <a href="#categorias">Categorias</a>
          <a href="#assistencia">Assistência</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a
          className="btn btn-whats header-whats"
          href={whatsappUrl(MSG_GENERICA)}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp da loja
        </a>
      </div>
    </header>
  );
}
