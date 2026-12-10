# Imagens — Space Shop Itapeva v2

- `astronauta.png` — astronauta com a logo SPACE SHOP no peito, fundo
  estrelado (772×1035). O arquivo é embutido em base64 em
  `scripts/assets-v2.json` e extraído para cá em build por
  `scripts/extract-assets.mjs`.

- A **logo real** da loja (`/logo/logo.png`, 512×512) NÃO fica nesta pasta: ela
  vem do manifest existente do repo, `scripts/assets-manifest.json`, e é
  extraída em build pelo mesmo script.

- As fotos dos produtos e da Terra são externas (URLs verificadas em
  `assets-urls.md`, na raiz do projeto) e carregadas via `<img>` simples.
