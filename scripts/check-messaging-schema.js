
const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function checkMessagingTables() {
  try {
    console.log('🔍 Checking for messaging tables...');
    
    const tablesRes = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('conversations', 'messages');
    `);

    console.log('Found tables:', tablesRes.rows.map(r => r.table_name));

    if (tablesRes.rows.length === 2) {
        console.log('✅ Both tables exist.');
        
        // Check columns for conversations
        const convCols = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'conversations';
        `);
        console.log('\nconversations columns:', convCols.rows.map(r => `${r.column_name} (${r.data_type})`));

        // Check columns for messages
        const msgCols = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'messages';
        `);
        console.log('\nmessages columns:', msgCols.rows.map(r => `${r.column_name} (${r.data_type})`));

    } else {
        console.log('❌ Missing tables.');
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await pool.end();
  }
}

checkMessagingTables();
