// Extrai os assets embutidos em base64 nos manifests para o disco,
// antes do `next build`. Lê DOIS manifests, se existirem:
//   - scripts/assets-manifest.json  (logo real da loja, v1)
//   - scripts/assets-v2.json        (astronauta da v2)
// Cada manifest é um mapa { "caminho/relativo": "base64..." }.
// Manifest ausente é apenas avisado, não quebra o build.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

for (const name of ["assets-manifest.json", "assets-v2.json"]) {
  const manifestPath = path.join(root, "scripts", name);
  if (!fs.existsSync(manifestPath)) {
    console.warn(`[extract-assets] manifest ausente, pulando: scripts/${name}`);
    continue;
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  for (const [file, data] of Object.entries(manifest)) {
    const dest = path.join(root, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(data, "base64"));
    console.log(`[extract-assets] ${file}`);
  }
}
