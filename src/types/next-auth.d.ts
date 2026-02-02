import type { DefaultUser } from 'next-auth';
import { UserRole } from './index';

declare module 'next-auth' {
  interface User extends DefaultUser {
    id: string;
    role: UserRole;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: UserRole;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: UserRole;
  }
}
