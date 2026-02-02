import { auth } from '@/lib/auth/auth.provider';
import { redirect } from 'next/navigation';
import { UserRole } from '@/types';

export async function requireAuth(allowedRoles?: UserRole[]) {
  const session = await auth();

  if (!session) {
    redirect('/auth/login');
  }

  if (allowedRoles && !allowedRoles.includes(session.user.role)) {
    redirect('/unauthorized');
  }

  return session;
}

export async function getSession() {
  return await auth();
}

export async function isAuthenticated(): Promise<boolean> {
  const session = await auth();
  return !!session;
}

export async function getUserRole(): Promise<UserRole | null> {
  const session = await auth();
  return session?.user?.role || null;
}

export async function hasRole(role: UserRole): Promise<boolean> {
  const session = await auth();
  return session?.user?.role === role;
}

export async function hasAnyRole(roles: UserRole[]): Promise<boolean> {
  const session = await auth();
  return session ? roles.includes(session.user.role) : false;
}
