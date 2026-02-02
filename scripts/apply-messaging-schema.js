
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function applyMessagingSchema() {
  try {
    const sqlPath = path.join(__dirname, '../database/messaging-schema.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    console.log('📜 Applying messaging schema...');
    await pool.query(sql);
    console.log('✅ Messaging schema applied successfully.');
    
  } catch (err) {
    console.error('❌ Error applying schema:', err);
  } finally {
    await pool.end();
  }
}

applyMessagingSchema();
