const fs=require('fs');const path=require('path');
function exists(p){ return fs.existsSync(p); }
const root=process.cwd();
const required = [
  '.github/workflows/ci.yml',
  '.github/workflows/security.yml',
  'src/lib/logging.ts',
  'src/lib/http.ts',
  'src/env.server.ts',
  'playwright.config.ts',
  'e2e/a11y.spec.ts',
  'k6/load-test.js',
  'src/app/api/ready/route.ts',
];
let ok=true;
for(const r of required){ if(!exists(path.join(root,r))){ console.error('Missing required scaffold:', r); ok=false; } }
process.exit(ok?0:2);
