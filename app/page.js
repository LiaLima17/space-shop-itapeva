import { Suspense } from "react";
import Hero from "@/components/hero/Hero";
import TemasCarousel from "@/components/temas/TemasCarousel";
import Ofertas from "@/components/ofertas/Ofertas";
import Categorias from "@/components/categorias/Categorias";
import Vitrine from "@/components/vitrine/Vitrine";
import Vestuario from "@/components/vestuario/Vestuario";
import Encomendas from "@/components/encomendas/Encomendas";
import Consertos from "@/components/consertos/Consertos";
import Avaliacoes from "@/components/avaliacoes/Avaliacoes";
import Faq from "@/components/faq/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <TemasCarousel />
      <Ofertas />
      <Categorias />
      <Suspense><Vitrine limite={8} /></Suspense>
      <Vestuario limite={4} />
      <Encomendas />
      <Consertos />
      <Avaliacoes />
      <Faq />
    </>
  );
}
