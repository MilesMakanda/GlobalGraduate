#!/usr/bin/env node

/**
 * Quick migration script to add contact information fields
 */

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres123@localhost:5432/abroadskills'
});

async function runMigration() {
  const client = await pool.connect();
  try {
    console.log('🔄 Running migration: Add contact information fields...');

    const migrationSQL = `
      ALTER TABLE student_profiles 
      ADD COLUMN IF NOT EXISTS phone_number VARCHAR(20),
      ADD COLUMN IF NOT EXISTS twitter_url VARCHAR(500),
      ADD COLUMN IF NOT EXISTS linkedin_url VARCHAR(500),
      ADD COLUMN IF NOT EXISTS github_url VARCHAR(500),
      ADD COLUMN IF NOT EXISTS instagram_url VARCHAR(500);

      CREATE INDEX IF NOT EXISTS idx_student_profiles_phone_number ON student_profiles(phone_number);
    `;

    await client.query(migrationSQL);
    console.log('✅ Migration completed successfully!');
    console.log('   - Added phone_number VARCHAR(20)');
    console.log('   - Added twitter_url VARCHAR(500)');
    console.log('   - Added linkedin_url VARCHAR(500)');
    console.log('   - Added github_url VARCHAR(500)');
    console.log('   - Added instagram_url VARCHAR(500)');

  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  } finally {
    await client.release();
    await pool.end();
  }
}

runMigration();
