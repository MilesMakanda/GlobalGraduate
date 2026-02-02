import { query, queryOne, transaction } from './client';
import * as bcrypt from 'bcryptjs';

export interface User {
  id: string;
  email: string;
  password_hash: string;
  role: 'student' | 'school' | 'embassy' | 'employer';
  created_at: Date;
  updated_at: Date;
}

/**
 * Find user by email
 */
export async function findUserByEmail(email: string): Promise<User | null> {
  return queryOne<User>(
    'SELECT id, email, password_hash, role, created_at, updated_at FROM users WHERE email = $1',
    [email.toLowerCase()]
  );
}

/**
 * Find user by ID
 */
export async function findUserById(id: string): Promise<User | null> {
  return queryOne<User>(
    'SELECT id, email, password_hash, role, created_at, updated_at FROM users WHERE id = $1',
    [id]
  );
}

/**
 * Verify password
 */
export async function verifyPassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  try {
    return await bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}

/**
 * Hash password
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Create a new user
 */
export async function createUser(data: {
  email: string;
  password: string;
  role: 'student' | 'school' | 'embassy' | 'employer';
  first_name: string;
  last_name: string;
}): Promise<User> {
  const passwordHash = await hashPassword(data.password);
  const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const user = await queryOne<User>(
    `INSERT INTO users (id, email, password_hash, role, first_name, last_name, is_active, email_verified, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, true, false, NOW(), NOW())
     RETURNING *`,
    [id, data.email.toLowerCase(), passwordHash, data.role, data.first_name, data.last_name]
  );

  if (!user) {
    throw new Error('Failed to create user');
  }

  return user;
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  id: string,
  data: Partial<Omit<User, 'id' | 'email' | 'password_hash' | 'created_at'>>
): Promise<User> {
  const updates = [];
  const values: any[] = [id];
  let paramIndex = 2;

  if (data.role !== undefined) {
    updates.push(`role = $${paramIndex++}`);
    values.push(data.role);
  }

  updates.push(`updated_at = NOW()`);

  const user = await queryOne<User>(
    `UPDATE users SET ${updates.join(', ')} WHERE id = $1 RETURNING *`,
    values
  );

  if (!user) {
    throw new Error('User not found');
  }

  return user;
}

/**
 * Change password
 */
export async function changePassword(id: string, newPassword: string): Promise<void> {
  const passwordHash = await hashPassword(newPassword);

  const result = await query(
    `UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2`,
    [passwordHash, id]
  );

  if (result.rowCount === 0) {
    throw new Error('User not found');
  }
}

/**
 * Authenticate user (used by NextAuth)
 */
export async function authenticateUser(
  email: string,
  password: string
): Promise<User | null> {
  const user = await findUserByEmail(email);

  if (!user) {
    return null;
  }

  const isPasswordValid = await verifyPassword(password, user.password_hash);

  if (!isPasswordValid) {
    return null;
  }

  return user;
}

/**
 * Get user profile for display (excludes password)
 */
export async function getUserProfile(
  id: string
): Promise<Omit<User, 'password_hash'> | null> {
  const user = await findUserById(id);
  if (!user) {
    return null;
  }

  const { password_hash, ...userProfile } = user;
  return userProfile;
}

/**
 * List all users (admin only)
 */
export async function listUsers(limit = 50, offset = 0): Promise<User[]> {
  const result = await query<User>(
    'SELECT * FROM users WHERE is_active = true ORDER BY created_at DESC LIMIT $1 OFFSET $2',
    [limit, offset]
  );
  return result.rows;
}

/**
 * Count users by role
 */
export async function countUsersByRole(role: string): Promise<number> {
  const result = await queryOne<{ count: number }>(
    'SELECT COUNT(*) as count FROM users WHERE role = $1 AND is_active = true',
    [role]
  );
  return result?.count || 0;
}

/**
 * Seed demo users (development only)
 */
export async function seedDemoUsers(): Promise<void> {
  const demoUsers = [
    {
      email: 'student@example.com',
      password: 'password',
      role: 'student' as const,
      first_name: 'John',
      last_name: 'Student',
    },
    {
      email: 'school@example.com',
      password: 'password',
      role: 'school' as const,
      first_name: 'Dr.',
      last_name: 'Admin',
    },
    {
      email: 'embassy@example.com',
      password: 'password',
      role: 'embassy' as const,
      first_name: 'Embassy',
      last_name: 'Official',
    },
    {
      email: 'employer@example.com',
      password: 'password',
      role: 'employer' as const,
      first_name: 'Company',
      last_name: 'HR',
    },
  ];

  for (const userData of demoUsers) {
    try {
      // Check if user already exists
      const existing = await findUserByEmail(userData.email);
      if (existing) {
        console.log(`User ${userData.email} already exists, skipping...`);
        continue;
      }

      // Create user
      await createUser(userData);
      console.log(`Created demo user: ${userData.email}`);
    } catch (error) {
      console.error(`Error creating demo user ${userData.email}:`, error);
    }
  }
}

export default {
  findUserByEmail,
  findUserById,
  verifyPassword,
  hashPassword,
  createUser,
  updateUserProfile,
  changePassword,
  authenticateUser,
  getUserProfile,
  listUsers,
  countUsersByRole,
  seedDemoUsers,
};
