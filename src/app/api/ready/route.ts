import { prisma } from '@/lib/prisma';
export async function GET() {
  const checks: any = { db: false, env: {} };
  try { await prisma.$queryRaw`SELECT 1`; checks.db = true; } catch {}
  checks.env.OPENAI_API_KEY = !!process.env.OPENAI_API_KEY;
  checks.env.ANTHROPIC_API_KEY = !!process.env.ANTHROPIC_API_KEY;
  return new Response(JSON.stringify({ ok: checks.db, checks }), { status: checks.db ? 200 : 503 });
}
