import fs from 'node:fs';
import path from 'node:path';
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('index.html','dist/index.html');
// Arquivos grandes vem divididos em .partNN (limite de upload); remonta na ordem.
const groups=new Map();
for(const f of fs.readdirSync('assets-b64').sort()){
  const base=f.replace(/\.part\d+$/,'');
  if(!groups.has(base)) groups.set(base,[]);
  groups.get(base).push(f);
}
for(const [base,parts] of groups){
  const out=base.replace(/\.b64$/,'');
  const b64=parts.map(f=>fs.readFileSync(path.join('assets-b64',f),'utf8').trim()).join('');
  fs.writeFileSync(path.join('dist/assets',out),Buffer.from(b64,'base64'));
}
console.log('built',fs.readdirSync('dist/assets').length,'assets');
