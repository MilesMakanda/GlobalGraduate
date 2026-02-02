import { type NextAuthConfig } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { UserRole } from '@/types';
import { findUserByEmail, verifyPassword } from '@/lib/db/users';

declare module 'next-auth' {
  interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
  }
  interface Session {
    user: User;
  }
}

export const authOptions: NextAuthConfig = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'your@email.com' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials): Promise<{
        id: string;
        email: string;
        name: string;
        role: UserRole;
      } | null> {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Invalid credentials');
        }

        try {
          console.log('[AUTHORIZE] Attempting login for:', credentials.email);
          // Find user in database
          const user = await findUserByEmail(credentials.email as string);
          console.log('[AUTHORIZE] User found:', !!user);

          if (!user) {
            throw new Error('Invalid email or password');
          }

          // Verify password
          const isPasswordValid = await verifyPassword(
            credentials.password as string,
            user.password_hash
          );
          
          console.log('[AUTHORIZE] Password valid:', isPasswordValid);

          if (!isPasswordValid) {
            throw new Error('Invalid email or password');
          }

          const returnUser = {
            id: user.id,
            email: user.email,
            name: user.email,
            role: user.role as UserRole,
          };
          console.log('[AUTHORIZE] Returning user:', returnUser);
          return returnUser;
        } catch (error) {
          console.error('[AUTHORIZE] Auth error:', error);
          throw new Error('Authentication failed. Please try again.');
        }
      },
    }),
  ],
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },
  callbacks: {
    async jwt({ token, user, account }) {
      // On initial sign in, user is available
      if (user) {
        console.log('[JWT] Initial login - user:', { id: user.id, email: user.email, role: user.role });
        token.id = user.id;
        token.email = user.email;
        token.name = user.name || user.email;
        token.role = user.role || 'student';
      }
      console.log('[JWT] Returning token:', { id: token.id, email: token.email, role: token.role });
      return token;
    },
    async session({ session, token }) {
      console.log('[SESSION] Received token:', { id: token.id, email: token.email, role: token.role });
      console.log('[SESSION] Session before:', session);
      
      if (session) {
        if (!session.user) {
          session.user = { email: '' } as any;
        }
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        session.user.role = token.role as UserRole;
      }
      
      console.log('[SESSION] Session after:', { user: session?.user });
      return session;
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};
