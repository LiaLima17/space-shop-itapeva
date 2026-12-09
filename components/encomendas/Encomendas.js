"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/data/loja";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Encomendas() {
  const [item, setItem] = useState("");
  return (
    <section className="section split" id="encomendas">
      <SectionHeading eyebrow="Encomendas" titulo="Não achou? A gente encomenda" texto="Conta pra loja o que você procura e a mensagem já vai pronta no WhatsApp." />
      <form
        className="order-form"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(whatsappUrl(`Oi! Procuro este item: ${item || "(descrever item)"}. Vocês conseguem encomendar?`), "_blank");
        }}
      >
        <label>
          O que você procura?
          <input value={item} onChange={(e) => setItem(e.target.value)} placeholder="Ex.: jogo, console, figure…" />
        </label>
        <button className="btn btn-whats" type="submit">Enviar no WhatsApp</button>
      </form>
    </section>
  );
}
