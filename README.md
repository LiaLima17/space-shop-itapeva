# Space Shop Itapeva — site v2 (prévia)

Site conceito em **Next.js 15.3 + React 19** (JavaScript, `app/` router), página única,
fiel à prévia aprovada pela Li. **Sem carrinho de compras**: vitrine + WhatsApp.

## Rodar

```bash
npm install
npm run build   # extrai os assets embutidos e compila
npm start       # ou: npm run dev
```

## Estrutura

- `app/` — `layout.js`, `page.js` (página única), `globals.css` e 6 redirects
  (`consertos`, `contato`, `ofertas`, `temas`, `vestuario`, `vitrine` → `/`).
- `components/space/` — um componente por seção: `Starfield`, `PromoBar`,
  `Header`, `Hero`, `Collections`, `Vitrine`, `Categories`, `OrdersAssist`,
  `Reviews`, `Faq`, `Footer`, `FloatingWhatsApp`.
- `lib/data.js` — todos os dados da loja e as mensagens de WhatsApp.
- `scripts/` — `extract-assets.mjs` (lê os dois manifests e extrai os arquivos
  em build) e `assets-v2.json` (astronauta em base64).

## Assets

- **Logo real** (`/logo/logo.png`): vem do manifest existente do repo,
  `scripts/assets-manifest.json` (512×512, círculo preto SPACE SHOP). O
  `extract-assets.mjs` a extrai em build; sem o manifest, o build avisa e
  segue, mas a logo fica ausente.
- **Astronauta** (`/images/astronauta.png`): extraído em build de
  `scripts/assets-v2.json`.
- **Fotos dos produtos e da Terra**: URLs externas verificadas, listadas em
  `assets-urls.md`. O site usa `<img>` simples (nunca `next/image`), então se
  uma imagem remota falhar o card continua mostrando o texto.

## Fontes

Google Fonts via `@import` no `globals.css` (Sora + IBM Plex Mono), com
fallbacks de sistema. Nada de `next/font/google` (quebra build sem internet).

## Paleta

Fundo azul-marinho espacial profundo, acento roxo, preço em azul luminoso,
botões de WhatsApp verdes. **Zero laranja** em qualquer lugar.

## Aviso de prévia

Produtos, preços, campanha e avaliações são exemplos e devem ser confirmados
no WhatsApp da loja: (15) 99683-5656.
