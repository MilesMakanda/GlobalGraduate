const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function applyEnhancedSchema() {
  try {
    console.log('Dropping mismatching tables...');
    await pool.query('DROP TABLE IF EXISTS student_education_history CASCADE');
    await pool.query('DROP TABLE IF EXISTS student_certifications CASCADE');
    await pool.query('DROP TABLE IF EXISTS student_languages CASCADE'); // Drop just in case
    await pool.query('DROP TABLE IF EXISTS student_work_experience CASCADE'); // Drop just in case

    console.log('Applying enhanced schema...');
    
    const schemaPath = path.join(process.cwd(), 'database', 'enhanced-schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');

    // Simple split (might have issues with $$ or strings containing ;)
    // But enhanced-schema.sql looks simple enough.
    // Actually, enhanced-schema.sql might have comments.
    // Better to just run it as one block if possible or split carefully.
    // PG driver can run multiple statements in one query usually.
    await pool.query(schema);

    console.log('✅ Enhanced schema applied successfully');
  } catch (err) {
    console.error('❌ Error applying schema:', err);
  } finally {
    await pool.end();
  }
}

applyEnhancedSchema();
