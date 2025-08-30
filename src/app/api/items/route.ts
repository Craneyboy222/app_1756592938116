import { prisma } from '@/lib/prisma'
export async function GET() {
  try {
    const items = await (prisma as any).item.findMany({ orderBy: { createdAt: 'desc' } })
    return Response.json(items)
  } catch (e) {
    return new Response('database error', { status: 500 })
  }
}
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const created = await (prisma as any).item.create({ data: { name: String(body?.name || 'Untitled') } })
    return Response.json(created, { status: 201 })
  } catch (e) {
    return new Response('database error', { status: 500 })
  }
}