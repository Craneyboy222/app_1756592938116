type Role = 'USER' | 'ADMIN' | 'MANAGER'
export function hasRole(user: any, role: Role) { return user?.role === role }
export function requireRole(user: any, role: Role) { if (!hasRole(user, role)) throw new Error('forbidden') }