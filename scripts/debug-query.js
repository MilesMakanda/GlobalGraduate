const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function debugProfile() {
  try {
    // 1. Get a student user
    const userRes = await pool.query(`SELECT id, email FROM users WHERE role = 'student' LIMIT 1`);
    if (userRes.rows.length === 0) {
      console.log('No student user found');
      return;
    }
    const user = userRes.rows[0];
    console.log('Testing with user:', user);

    // 2. Get profile
    const profileRes = await pool.query(`
      SELECT 
        sp.id as profile_id
      FROM student_profiles sp
      WHERE sp.user_id = $1
    `, [user.id]);
    
    if (profileRes.rows.length === 0) {
      console.log('No profile found for user');
      return;
    }
    const profile = profileRes.rows[0];
    console.log('Found profile:', profile);

    // 3. Test skills query from route.ts
    console.log('Testing skills query...');
    try {
      const skillsRes = await pool.query(`
        SELECT id, skill_name, proficiency_level, proficiency_percentage, date_acquired
        FROM student_skills
        WHERE student_id = $1
        ORDER BY skill_name
      `, [profile.profile_id]);
      console.log('Skills query success. Rows:', skillsRes.rowCount);
    } catch (e) {
      console.error('Skills query failed:', e.message);
    }

    // 4. Test education query
    console.log('Testing education query...');
    try {
      const eduRes = await pool.query(`
        SELECT id, institution_name, degree_type, field_of_study, start_date, end_date, 
               is_current, gpa, achievements, country
        FROM student_education_history
        WHERE student_id = $1
        ORDER BY start_date DESC
      `, [profile.profile_id]);
      console.log('Education query success. Rows:', eduRes.rowCount);
    } catch (e) {
      console.error('Education query failed:', e.message);
    }

  } catch (err) {
    console.error('General error:', err);
  } finally {
    await pool.end();
  }
}

debugProfile();
