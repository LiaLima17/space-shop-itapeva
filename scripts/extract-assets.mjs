import fs from 'node:fs';
import path from 'node:path';
const manifest=JSON.parse(fs.readFileSync(new URL('./assets-manifest.json',import.meta.url),'utf8'));
for(const [file,data] of Object.entries(manifest)){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,Buffer.from(data,'base64'));}
