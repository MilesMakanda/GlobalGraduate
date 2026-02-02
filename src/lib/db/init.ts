/**
 * Database initialization script
 * Ensures tables exist and seeds demo data
 */

import { query } from './client';
import { seedDemoUsers } from './users';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Initialize the database from schema
 */
export async function initializeDatabase(): Promise<void> {
  try {
    console.log('Initializing database...');

    // Read schema file
    const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');

    // Split by statements and execute
    const statements = schema
      .split(';')
      .map((stmt) => stmt.trim())
      .filter((stmt) => stmt.length > 0);

    for (const statement of statements) {
      try {
        await query(statement);
      } catch (error) {
        // Ignore "already exists" errors
        if (
          error instanceof Error &&
          error.message.includes('already exists')
        ) {
          console.log(`Table already exists: ${statement.substring(0, 50)}...`);
        } else {
          console.error('Error executing statement:', error);
          throw error;
        }
      }
    }

    console.log('✅ Database schema initialized');

    // Seed demo users
    console.log('Seeding demo users...');
    await seedDemoUsers();
    console.log('✅ Demo users seeded');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
}

/**
 * Health check: verify database connection and basic table existence
 */
export async function healthCheck(): Promise<boolean> {
  try {
    // Test connection
    const result = await query('SELECT NOW()');
    if (!result.rows.length) {
      console.error('Database connection test failed');
      return false;
    }

    // Check if users table exists
    const tableCheck = await query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `);

    if (!tableCheck.rows[0]?.exists) {
      console.error('Users table does not exist. Run database initialization.');
      return false;
    }

    console.log('✅ Database health check passed');
    return true;
  } catch (error) {
    console.error('❌ Database health check failed:', error);
    return false;
  }
}

/**
 * Reset database (DANGEROUS - for development only)
 */
export async function resetDatabase(): Promise<void> {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Cannot reset database in production');
  }

  try {
    console.warn('⚠️ RESETTING DATABASE - ALL DATA WILL BE LOST');

    // Drop all tables
    const tables = [
      'job_applications',
      'jobs',
      'skills_endorsements',
      'student_skills',
      'accomplishments',
      'credential_verifications',
      'student_credentials',
      'school_credentials',
      'school_details',
      'embassy_details',
      'employer_details',
      'student_profiles',
      'users',
    ];

    for (const table of tables) {
      try {
        await query(`DROP TABLE IF EXISTS ${table} CASCADE`);
        console.log(`Dropped table: ${table}`);
      } catch (error) {
        console.error(`Error dropping table ${table}:`, error);
      }
    }

    // Reinitialize
    await initializeDatabase();
    console.log('✅ Database reset complete');
  } catch (error) {
    console.error('❌ Database reset failed:', error);
    throw error;
  }
}

/**
 * Run database migrations
 */
export async function runMigrations(): Promise<void> {
  try {
    console.log('Running migrations...');

    // Read migrations directory
    const migrationsDir = path.join(process.cwd(), 'database');
    const files = fs.readdirSync(migrationsDir)
      .filter(file => file.startsWith('migrate-') && file.endsWith('.sql'))
      .sort();

    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const migrationSql = fs.readFileSync(filePath, 'utf-8');

      console.log(`Running migration: ${file}`);

      // Split by statements and execute
      const statements = migrationSql
        .split(';')
        .map((stmt) => stmt.trim())
        .filter((stmt) => stmt.length > 0 && !stmt.startsWith('--'));

      for (const statement of statements) {
        try {
          await query(statement);
        } catch (error) {
          // Log but don't fail on constraint/duplicate errors
          if (
            error instanceof Error &&
            (error.message.includes('already exists') ||
             error.message.includes('duplicate') ||
             error.message.includes('ALREADY'))
          ) {
            console.log(`⚠️  Already migrated: ${statement.substring(0, 50)}...`);
          } else {
            throw error;
          }
        }
      }

      console.log(`✅ Completed: ${file}`);
    }

    console.log('✅ All migrations completed');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  }
}

export default {
  initializeDatabase,
  healthCheck,
  resetDatabase,
  runMigrations,
};
