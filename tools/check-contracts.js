const fs=require('fs');const path=require('path');
const ROOT=process.cwd();
function walk(dir){ return fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>{ const p=path.join(dir,d.name); return d.isDirectory()? walk(p): [p]; }); }
const apiDir = path.join(ROOT,'src','app','api');
let ok=true;
if (fs.existsSync(apiDir)) {
  for(const file of walk(apiDir).filter(f=>/.(ts|tsx|js)$/.test(f))){
    const text = fs.readFileSync(file,'utf8');
    const hasZod = /z.object(/.test(text) || /ZodSchema/.test(text);
    const hasValidate = /exports+consts+schema/.test(text) || /validates*(/.test(text);
    if(!hasZod || !hasValidate){ console.error('Missing contract in', file); ok=false; }
  }
}
process.exit(ok?0:2);
