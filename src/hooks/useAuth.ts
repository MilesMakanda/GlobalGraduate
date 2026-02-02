'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { UserRole } from '@/types';

export function useAuth() {
  const { data: session, status } = useSession();
  const router = useRouter();

  return {
    session,
    user: session?.user,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading',
    role: session?.user?.role,
    userId: session?.user?.id,
  };
}

export function useRequireAuth(allowedRoles?: UserRole[]) {
  const { session, isLoading, role } = useAuth();
  const router = useRouter();

  if (!isLoading && !session) {
    router.push('/auth/login');
  }

  if (!isLoading && allowedRoles && role && !allowedRoles.includes(role)) {
    router.push('/unauthorized');
  }

  return { session, isLoading };
}

export function useHasRole(role: UserRole): boolean {
  const { role: userRole } = useAuth();
  return userRole === role;
}

export function useHasAnyRole(roles: UserRole[]): boolean {
  const { role: userRole } = useAuth();
  return userRole ? roles.includes(userRole) : false;
}

export async function signInUser(email: string, password: string) {
  return await signIn('credentials', {
    email,
    password,
    redirect: false,
  });
}

export async function signOutUser() {
  return await signOut({ redirectTo: '/auth/login' });
}
