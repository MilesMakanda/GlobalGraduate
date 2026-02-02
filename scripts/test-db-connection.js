/**
 * Simple database connection test
 */
const { Pool } = require('pg');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

async function testConnection() {
  console.log('🔍 Testing PostgreSQL Connection...\n');
  
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    console.error('❌ DATABASE_URL not set in .env.local');
    process.exit(1);
  }
  
  console.log('Connection string:', databaseUrl.replace(/:[^@]*@/, ':****@'));
  
  const pool = new Pool({
    connectionString: databaseUrl,
    connectionTimeoutMillis: 5000,
  });

  try {
    // Test connection
    const client = await pool.connect();
    console.log('✅ Connected to database!\n');
    
    // Get server info
    const result = await client.query('SELECT version();');
    console.log('📊 Server Info:');
    console.log(result.rows[0].version);
    
    // Check if database tables exist
    console.log('\n📋 Checking tables...');
    const tables = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    if (tables.rows.length === 0) {
      console.log('⚠️  No tables found. Database appears empty.');
      console.log('\nRun: npm run db:init  (to initialize schema)');
    } else {
      console.log(`Found ${tables.rows.length} table(s):`);
      tables.rows.forEach(row => console.log(`  - ${row.table_name}`));
    }
    
    client.release();
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:');
    console.error(error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

testConnection();
