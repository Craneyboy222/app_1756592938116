import * as fs from 'fs';
import * as path from 'path';
export function audit(event: string, details: Record<string, any> = {}) {
  try {
    const dir = path.join(process.cwd(), 'logs');
    try { fs.mkdirSync(dir, { recursive: true }); } catch {}
    const entry = JSON.stringify({ ts: new Date().toISOString(), event, ...details });
    fs.appendFileSync(path.join(dir, 'audit.log'), entry + '\n', { encoding: 'utf8' });
  } catch {}
}
