#!/usr/bin/env node

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres123@localhost:5432/abroadskills',
});

async function runMigration() {
  const client = await pool.connect();
  try {
    console.log('Running registration migration...');
    const migrationSql = fs.readFileSync(
      path.join(__dirname, '../database/migration-add-registration.sql'),
      'utf-8'
    );

    await client.query(migrationSql);
    console.log('✅ Registration migration completed successfully!');
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  } finally {
    client.release();
    pool.end();
  }
}

runMigration();
