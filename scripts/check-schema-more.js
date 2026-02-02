const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function checkSchema() {
  try {
    const res = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'student_work_experience'
    `);
    console.log('Columns in student_work_experience:', res.rows.map(r => r.column_name));
    
    const res2 = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'student_certifications'
    `);
    console.log('Columns in student_certifications:', res2.rows.map(r => r.column_name));

    const res3 = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'student_languages'
    `);
    console.log('Columns in student_languages:', res3.rows.map(r => r.column_name));

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await pool.end();
  }
}

checkSchema();
