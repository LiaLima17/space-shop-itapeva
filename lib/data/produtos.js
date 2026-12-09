const vestuario = [
  ["Camiseta Space Explorer", "/vestuario/camiseta-space-explorer.webp", "space"],
  ["Moletom Anime Ninja", "/vestuario/moletom-ninja.webp", "naruto"],
  ["Camiseta Pirata", "/vestuario/camiseta-pirata.webp", "onepiece"],
  ["Camiseta Space Meow", "/vestuario/camiseta-space-meow.webp", "kitty"],
  ["Camiseta Kuromi", "/vestuario/camisa-kuromi.png", "kuromi"],
  ["Camiseta Naruto Olhos", "/vestuario/camisa-naruto-olhos.png", "naruto"],
  ["Camiseta Itachi", "/vestuario/camisa-itachi.png", "naruto"],
  ["Camiseta Sukuna", "/vestuario/camisa-sukuna.png", "geek"],
  ["Camiseta Planeta & Relógio", "/vestuario/camisa-planeta-relogio.png", "space"],
  ["Camiseta Space Hexágonos", "/vestuario/camisa-space-hexagonos.png", "space"],
  ["Camiseta Space Neon", "/vestuario/camisa-space-neon.png", "space"],
  ["Camiseta Arise Sombrio", "/vestuario/camisa-arise-sombrio.png", "geek"],
  ["Camiseta Gojo & Geto", "/vestuario/camisa-gojo-geto.png", "geek"],
].map(([nome, imagem, tema], i) => ({
  id: `vestuario-${i + 1}`, nome, imagem, tema, categoria: "geek", tipo: "Vestuário conceito",
}));

const vitrine = [
  ["Console de nova geração", "consoles", "Consulte modelos e encomendas"],
  ["Jogo em mídia física", "jogos", "Lançamentos e clássicos"],
  ["Celular + acessórios", "celulares", "Aparelhos, capas e películas"],
  ["Controle sem fio", "acessorios", "Para jogar sem travar"],
  ["Camiseta Piticas", "geek", "Autorizada Piticas"],
  ["Funko / figure colecionável", "colecionaveis", "Para completar a prateleira"],
  ["Pelúcia geek", "colecionaveis", "Presente que acerta"],
  ["Conserto de celular", "consertos", "Avaliação na loja"],
].map(([nome, categoria, descricao], i) => ({
  id: `vitrine-${i + 1}`, nome, categoria, descricao, tipo: "Exemplo de vitrine",
}));

export const produtos = [...vestuario, ...vitrine];
export const pecasVestuario = vestuario;
