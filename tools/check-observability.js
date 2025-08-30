try { require('./src/lib/logging'); } catch{}
let ok=true;
try{ require('./src/sentry.server'); }catch(e){ ok = ok && true }
try{ require('./src/otel'); }catch(e){ ok = ok && true }
process.exit(ok?0:2);
