import { prisma } from '@/lib/prisma'
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return Response.json({ status: 'ok' });
  } catch (e) {
    return new Response('db error', { status: 500 });
  }
}