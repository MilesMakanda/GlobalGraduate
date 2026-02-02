const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function addColumn() {
  try {
    console.log('Adding profile_display_template column...');
    await pool.query("ALTER TABLE student_profiles ADD COLUMN IF NOT EXISTS profile_display_template VARCHAR(50) DEFAULT 'standard'");
    console.log('Column added successfully');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await pool.end();
  }
}

addColumn();
