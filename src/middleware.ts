import { auth } from '@/lib/auth/auth.provider';

export const middleware = auth;

export const config = {
  matcher: [
    '/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)',
  ],
};

export const runtime = 'nodejs';

