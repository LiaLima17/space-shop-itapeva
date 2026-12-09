# Space Shop Itapeva — prévia de site

Projeto de prévia/vitrine para a Space Shop Itapeva (games, geek, celulares, acessórios, presentes e autorizada Piticas).

## Dados da loja
- Endereço: Rua Mario Prandini, 372, Centro, Itapeva/SP
- WhatsApp: (15) 99683-5656
- Instagram: @spaceshop.itapeva
- Horário público: seg–sex 9h–18h; sáb 9h–13h

## Direção visual
- Geek voltado ao espaço, sem gradiente genérico de IA
- Fundo escuro com marcas d'água repetidas
- Transições de folha rasgada entre seções/temas
- Carrossel de ofertas e carrossel de temas/coleções
- Fundo muda conforme slide, rolagem e clique nos tópicos
- Easter eggs escondidos

## Estrutura
- `assets/logo/` — logo real da loja (PNG/SVG, fundo transparente se possível)
- `assets/icons/` — ícones reais
- `assets/products/fake/` — produtos fake/exemplares para a prévia
- `assets/themes/` — imagens por tema/coleção
- `assets/refs/` — referências visuais enviadas pela Li
- `data/products.example.json` — modelo de cadastro de produtos
- `docs/checklist.md` — o que falta enviar/decidir

## Observação
Produtos, preços e disponibilidade da prévia são exemplares até a loja confirmar o catálogo real.

## Versão Next.js (JavaScript)

Projeto organizado como o `7rex-team`: rotas em `app/`, componentes por seção em
`components/` e conteúdo/dados em `lib/`. Visual clean e sério, com identidade
geek/espacial, marcas d'água leves e cores de tema como acento.

```bash
npm install
npm run dev
npm run build
```

Rotas: `/`, `/temas`, `/ofertas`, `/vitrine`, `/vestuario`, `/consertos`, `/contato`.
