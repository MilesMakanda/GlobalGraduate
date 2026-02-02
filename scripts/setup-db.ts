#!/usr/bin/env node

/**
 * Database setup CLI script
 * Usage: npx ts-node scripts/setup-db.ts [command]
 * 
 * Commands:
 *   init       - Initialize database with schema and demo data
 *   migrate    - Run pending migrations
 *   check      - Health check database connection
 *   reset      - Reset database (development only)
 *   seed       - Seed demo users only
 */

import { initializeDatabase, healthCheck, resetDatabase, runMigrations } from '../src/lib/db/init';
import { seedDemoUsers } from '../src/lib/db/users';

async function main() {
  const command = process.argv[2] || 'init';

  try {
    switch (command) {
      case 'init':
        console.log('🚀 Initializing database...');
        await initializeDatabase();
        break;

      case 'migrate':
        console.log('🔄 Running migrations...');
        await runMigrations();
        break;

      case 'check':
        console.log('🔍 Checking database health...');
        const isHealthy = await healthCheck();
        process.exit(isHealthy ? 0 : 1);
        break;

      case 'reset':
        console.log('⚠️  Resetting database...');
        await resetDatabase();
        break;

      case 'seed':
        console.log('🌱 Seeding demo users...');
        await seedDemoUsers();
        break;

      default:
        console.error(`Unknown command: ${command}`);
        console.log('Available commands: init, migrate, check, reset, seed');
        process.exit(1);
    }

    console.log('✅ Done!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

main();
