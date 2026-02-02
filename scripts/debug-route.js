const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function debugRoute() {
  try {
    console.log('Starting debug...');
    
    // 1. Get a student user
    const userRes = await pool.query(`SELECT id, email FROM users WHERE role = 'student' LIMIT 1`);
    if (userRes.rows.length === 0) {
      console.log('No student user found');
      return;
    }
    const user = userRes.rows[0];
    console.log('User:', user);

    // 2. Get profile
    console.log('Fetching main profile...');
    const profileRes = await pool.query(`
      SELECT 
        sp.id as profile_id,
        sp.full_name,
        sp.date_of_birth,
        sp.nationality,
        sp.passport_number,
        sp.host_country,
        sp.host_institution,
        sp.field_of_study,
        sp.enrollment_date,
        sp.expected_graduation,
        sp.bio,
        sp.profile_photo_url,
        sp.portfolio_url,
        sp.profile_display_template,
        sp.phone_number,
        sp.twitter_url,
        sp.linkedin_url,
        sp.github_url,
        sp.instagram_url
      FROM student_profiles sp
      WHERE sp.user_id = $1
    `, [user.id]);
    
    if (profileRes.rows.length === 0) {
      console.log('Profile not found');
      return;
    }
    const profile = profileRes.rows[0];
    console.log('Profile found:', profile.profile_id);

    // 3. Skills
    console.log('Fetching skills...');
    const skillsRes = await pool.query(`
      SELECT id, skill_name, proficiency_level, proficiency_percentage, created_at as date_acquired
      FROM student_skills
      WHERE student_id = $1
      ORDER BY skill_name
    `, [profile.profile_id]);
    console.log('Skills:', skillsRes.rowCount);

    // 4. Education
    console.log('Fetching education...');
    const eduRes = await pool.query(`
      SELECT id, institution_name, degree_type, field_of_study, start_date, end_date, 
             is_current, gpa, achievements, country
      FROM student_education_history
      WHERE student_id = $1
      ORDER BY start_date DESC
    `, [profile.profile_id]);
    console.log('Education:', eduRes.rowCount);

    // 5. Certifications
    console.log('Fetching certifications...');
    const certRes = await pool.query(`
      SELECT id, certification_name, issuing_organization, issue_date, expiry_date,
             credential_id, credential_url, description, skills_gained
      FROM student_certifications
      WHERE student_id = $1
      ORDER BY issue_date DESC
    `, [profile.profile_id]);
    console.log('Certifications:', certRes.rowCount);

    // 6. Languages
    console.log('Fetching languages...');
    const langRes = await pool.query(`
      SELECT id, language, proficiency_level, is_native
      FROM student_languages
      WHERE student_id = $1
      ORDER BY language
    `, [profile.profile_id]);
    console.log('Languages:', langRes.rowCount);

    // 7. Work Experience
    console.log('Fetching work experience...');
    const workRes = await pool.query(`
      SELECT id, company_name, position, start_date, end_date, is_current,
             location, description, achievements, skills_used
      FROM student_work_experience
      WHERE student_id = $1
      ORDER BY start_date DESC
    `, [profile.profile_id]);
    console.log('Work Experience:', workRes.rowCount);

    console.log('ALL QUERIES SUCCESSFUL');

  } catch (err) {
    console.error('FAILED:', err.message);
    if (err.column) console.error('Column:', err.column);
    if (err.table) console.error('Table:', err.table);
  } finally {
    await pool.end();
  }
}

debugRoute();
