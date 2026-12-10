// Space Shop — Itapeva/SP · dados reais da loja (não inventar).
// Todas as mensagens de WhatsApp vão para 5515996835656.

export const loja = {
  nome: "Space Shop",
  cidade: "Itapeva/SP",
  endereco: "Rua Mario Prandini, 372, Centro, Itapeva/SP",
  enderecoCurto: "Rua Mario Prandini, 372",
  whatsappNumero: "5515996835656",
  whatsappLabel: "(15) 99683-5656",
  instagramHandle: "@spaceshop.itapeva",
  instagramUrl: "https://instagram.com/spaceshop.itapeva",
  avaliacao: "5,0",
  frentes: 7,
  horarioSemana: "Segunda a sexta, das 9h às 18h",
  horarioSabado: "Sábado, das 9h às 13h",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua%20Mario%20Prandini%2C%20372%2C%20Centro%2C%20Itapeva%2FSP",
};

export function whatsappUrl(mensagem) {
  return `https://wa.me/${loja.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

// Mensagem genérica (header, hero, botão flutuante).
export const MSG_GENERICA = "Oi! Vim pelo site da Space Shop e quero saber mais.";

export const colecoes = [
  {
    id: "hello-kitty",
    titulo: "Hello Kitty & My Melody",
    descricao: "Fofura Sanrio em pelúcias, acessórios e presentes.",
    cor: "rosa",
    mensagem: "Oi! Quero ver as novidades Hello Kitty e My Melody.",
  },
  {
    id: "anime",
    titulo: "Anime",
    descricao: "Seu anime favorito em figuras, camisetas e colecionáveis.",
    cor: "roxo",
    mensagem: "Oi! Quero ver os produtos de anime da loja.",
  },
  {
    id: "games",
    titulo: "Games",
    descricao: "Jogos, consoles e controles para todas as plataformas.",
    cor: "azul",
    mensagem: "Oi! Quero ver os games e consoles da loja.",
  },
  {
    id: "celulares",
    titulo: "Celulares & Tech",
    descricao: "Celulares, capinhas, películas e acessórios.",
    cor: "verde-agua",
    mensagem: "Oi! Quero ver os celulares e acessórios da loja.",
  },
  {
    id: "colecionaveis",
    titulo: "Colecionáveis",
    descricao: "Funkos, figuras e itens raros para a sua coleção.",
    cor: "roxo-escuro",
    mensagem: "Oi! Quero ver os colecionáveis da loja.",
  },
];

export const campanha = {
  titulo: "Semana da Mídia Física",
  subtitulo: "Jogos em mídia física para PS5, PS4 e Nintendo Switch.",
  texto:
    "Mídia física tem aquele charme: colecionar, emprestar, trocar. Pergunte no WhatsApp quais títulos chegaram nesta semana.",
  mensagem: "Oi! Quero saber os jogos da Semana da Mídia Física.",
};

export const produtos = [
  {
    id: "dualsense",
    nome: "Controle DualSense PS5",
    descricao: "Controle sem fio oficial PlayStation 5, branco.",
    imagem:
      "https://shop.futurespace.mu/web/image/product.image/2053/image_1024/Side?unique=31b55df",
    imagemAlt: "Controle sem fio PlayStation 5 DualSense branco",
    categoria: "Games",
    precoAntigo: "R$ 499,90",
    preco: "R$ 449,90",
    desconto: "-10%",
    parcela: "em 3× de R$ 149,97",
    mensagem: "Oi! Vi o Controle DualSense PS5 no site e quero saber mais.",
  },
  {
    id: "switch",
    nome: "Nintendo Switch",
    descricao: "Console Nintendo Switch cinza com Joy-Con.",
    imagem:
      "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/ncom/en_US/products/hardware/nintendo-switch-gray/110477-nintendo-switch-gray-gray-console-joy-con-tabletop-mode-1200x675",
    imagemAlt: "Console Nintendo Switch cinza com Joy-Con",
    categoria: "Consoles",
    precoAntigo: "R$ 2.499,90",
    preco: "R$ 2.299,90",
    desconto: "-8%",
    parcela: "em 10× de R$ 229,99",
    mensagem: "Oi! Vi o Nintendo Switch no site e quero saber mais.",
  },
  {
    id: "funko-goku",
    nome: "Funko Pop! Goku Ultra Instinct",
    descricao: "Dragon Ball Super nº 1211, Goku Ultra Instinct com Kamehameha.",
    imagem: "https://u-mercari-images.mercdn.net/photos/m58407884468_2.jpg",
    imagemAlt: "Funko Pop Goku Ultra Instinct na caixa",
    categoria: "Colecionáveis",
    precoAntigo: "R$ 179,90",
    preco: "R$ 149,90",
    desconto: "-17%",
    parcela: "em 3× de R$ 49,97",
    mensagem: "Oi! Vi o Funko Pop! Goku Ultra Instinct no site e quero saber mais.",
  },
  {
    id: "pelucias",
    nome: "Pelúcias Hello Kitty & My Melody",
    descricao: "Pelúcias grandes da Sanrio, Hello Kitty e My Melody.",
    imagem: "https://down-ph.img.susercontent.com/file/sg-11134201-8261u-mlsvnl1np1qd3b",
    imagemAlt: "Pelúcias Hello Kitty e My Melody",
    categoria: "Kawaii",
    precoAntigo: "R$ 119,90",
    preco: "R$ 89,90",
    desconto: "-25%",
    parcela: "em 2× de R$ 44,95",
    mensagem: "Oi! Vi as pelúcias Hello Kitty no site e quero saber mais.",
  },
  {
    id: "celulares",
    nome: "Celulares e smartphones",
    descricao: "Consulte os modelos disponíveis na loja.",
    imagem:
      "https://media.carrefour.fr/media/referential/media/33f00e76040c46c3a246026aeea83834/p_1500x1500/6941764453111_4.jpg",
    imagemAlt: "Smartphone moderno",
    categoria: "Celulares",
    precoAntigo: null,
    preco: "a partir de R$ 899,90",
    desconto: null,
    parcela: "em até 10×",
    mensagem: "Oi! Quero saber os modelos de celular disponíveis na loja.",
  },
  {
    id: "camisetas",
    nome: "Camisetas geek & anime Piticas",
    descricao: "Camisetas com estampas de anime e cultura geek.",
    imagem: "https://sg-test-11.slatic.net/p/2d5ecc13195d6d8535ac109559a4793a.jpg",
    imagemAlt: "Camiseta preta com estampa de anime",
    categoria: "Vestuário",
    precoAntigo: "R$ 99,90",
    preco: "R$ 79,90",
    desconto: "-20%",
    parcela: "em 2× de R$ 39,95",
    mensagem: "Oi! Vi as camisetas geek no site e quero ver os modelos.",
  },
];

export const filtros = [
  "Tudo",
  "Games",
  "Consoles",
  "Colecionáveis",
  "Celulares",
  "Vestuário",
  "Kawaii",
];

export const categorias = [
  {
    numero: "01",
    titulo: "Games",
    descricao: "Jogos físicos e digitais para todas as plataformas.",
    mensagem: "Oi! Quero ver os games da loja.",
    tipo: "whatsapp",
  },
  {
    numero: "02",
    titulo: "Consoles",
    descricao: "PlayStation, Nintendo e Xbox na loja.",
    mensagem: "Oi! Quero ver os consoles da loja.",
    tipo: "whatsapp",
  },
  {
    numero: "03",
    titulo: "Geek & Piticas",
    descricao: "Vestuário geek e anime da Piticas.",
    mensagem: "Oi! Quero ver o vestuário geek da loja.",
    tipo: "whatsapp",
  },
  {
    numero: "04",
    titulo: "Celulares",
    descricao: "Aparelhos novos e acessórios.",
    mensagem: "Oi! Quero ver os celulares da loja.",
    tipo: "whatsapp",
  },
  {
    numero: "05",
    titulo: "Acessórios",
    descricao: "Capas, películas, fones e muito mais.",
    mensagem: "Oi! Quero ver os acessórios da loja.",
    tipo: "whatsapp",
  },
  {
    numero: "06",
    titulo: "Colecionáveis & presentes",
    descricao: "Funkos, figuras e presentes para quem ama geek.",
    mensagem: "Oi! Quero ver os colecionáveis e presentes da loja.",
    tipo: "whatsapp",
  },
  {
    numero: "07",
    titulo: "Assistência",
    descricao: "Troca de tela, bateria e avaliação do aparelho.",
    tipo: "ancora",
    ancora: "#assistencia",
  },
  {
    numero: "+",
    titulo: "Encomendas",
    descricao: "Não achou na loja? A gente encomenda para você.",
    tipo: "ancora",
    ancora: "#encomendas",
  },
];

export const servicosAssistencia = [
  "Troca de tela",
  "Bateria",
  "Capas e películas",
  "Acessórios",
  "Avaliação do aparelho",
];

export const MSG_AVALIACAO = "Oi! Preciso de uma avaliação do meu celular.";

export function mensagemEncomenda(texto) {
  const limpo = (texto || "").trim();
  if (!limpo) return "Oi! Quero encomendar um produto que não achei na loja.";
  return `Oi! Não achei na loja e quero encomendar: ${limpo}`;
}

export const avaliacoes = [
  {
    texto:
      "Atendimento ótimo, achei o jogo que procurava e ainda me ajudaram a escolher o melhor.",
  },
  {
    texto:
      "Loja no Centro, fácil de chegar, e sempre tem novidade geek quando passo por lá.",
  },
  {
    texto:
      "Encomendei um colecionável que não tinha na loja e chegou rapidinho. Recomendo!",
  },
];

export const faq = [
  {
    pergunta: "A loja vende online?",
    resposta:
      "Por enquanto o atendimento é pelo WhatsApp e a retirada é na loja, no Centro de Itapeva. Chama no WhatsApp que a gente combina.",
  },
  {
    pergunta: "Posso encomendar um jogo ou console?",
    resposta:
      "Pode! Se não tiver na loja, a gente encomenda. É só mandar o que você procura no formulário de encomendas ou direto no WhatsApp.",
  },
  {
    pergunta: "Os produtos e preços do site são reais?",
    resposta:
      "Os produtos, preços e a campanha desta página são exemplos de prévia e precisam ser confirmados no WhatsApp da loja.",
  },
  {
    pergunta: "Onde fica a loja?",
    resposta:
      "Rua Mario Prandini, 372, Centro, Itapeva/SP. Atendimento de segunda a sexta, das 9h às 18h, e sábado, das 9h às 13h.",
  },
];

export const imagemTerra =
  "https://anewdomain.net/wp-content/uploads/2015/07/blue-marble-nasa-810x810.png";
