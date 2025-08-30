const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const existing = await prisma.user.findFirst();
  if (!existing) {
    await prisma.user.create({ data: { email: 'admin@example.com', name: 'Admin', role: 'ADMIN' } });
  }
  try {
    const count = await prisma.item.count();
    if (count === 0) {
      await prisma.item.create({ data: { name: 'Sample Item A' } });
      await prisma.item.create({ data: { name: 'Sample Item B' } });
    }
  } catch (_) {}
}
main().finally(async () => { await prisma.$disconnect(); });