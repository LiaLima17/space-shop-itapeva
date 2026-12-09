export const loja = {
  nome: "Space Shop",
  cidade: "Itapeva · SP",
  endereco: "Rua Mario Prandini, 372, Centro, Itapeva/SP",
  whatsapp: "5515996835656",
  whatsappLabel: "(15) 99683-5656",
  instagram: "@spaceshop.itapeva",
  instagramUrl: "https://instagram.com/spaceshop.itapeva",
  horario: "Seg–Sex 9h–18h · Sáb 9h–13h",
  avaliacao: "5,0",
  segmentos: "Games · Geek · Informática · Celulares · Acessórios · Presentes",
};

export function whatsappUrl(mensagem) {
  return `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
