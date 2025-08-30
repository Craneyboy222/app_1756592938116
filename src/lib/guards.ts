import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function requireAuth() {
  const session = await (getServerSession as any)(authOptions as any);
  if (!session) throw new Error('unauthorized');
  return session;
}

export async function requireRole(role: string) {
  const session: any = await requireAuth();
  const roles = (session?.user?.roles || []) as string[];
  if (!roles.includes(role)) throw new Error('forbidden');
  return session;
}
