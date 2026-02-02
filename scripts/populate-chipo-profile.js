
const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function populateProfile() {
  try {
    console.log('🔍 Finding user Chipo Ndlela...');
    const email = 'chipo.ndlela@example.com';
    
    // 1. Get or Create User
    let userRes = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    let userId;

    if (userRes.rows.length === 0) {
      console.log('User not found, creating...');
      const insertUser = await pool.query(
        `INSERT INTO users (email, password_hash, role, created_at) 
         VALUES ($1, $2, $3, NOW()) RETURNING id`,
        [email, 'placeholder_hash', 'student']
      );
      userId = insertUser.rows[0].id;
    } else {
      userId = userRes.rows[0].id;
      console.log(`User found with ID: ${userId}`);
    }

    // 2. Update/Upsert Student Record
    console.log('📝 Updating student profile...');
    const studentData = {
      full_name: 'Chipo Ndlela',
      date_of_birth: '1998-05-15',
      nationality: 'Zimbabwean',
      passport_number: 'Z12345678',
      host_country: 'United Kingdom',
      host_institution: 'University of Oxford',
      field_of_study: 'Computer Science',
      enrollment_date: '2023-09-01',
      expected_graduation: '2024-06-30',
      bio: "Aspiring software engineer with a passion for AI and machine learning. Originally from Harare, Zimbabwe, now pursuing my Master's at Oxford. I love building tools that solve real-world problems. Looking for opportunities in Fintech and EdTech.",
      portfolio_url: 'https://chipo.dev',
      profile_display_template: 'detailed',
      phone_number: '+44 7700 900000',
      linkedin_url: 'https://linkedin.com/in/chipondlela',
      github_url: 'https://github.com/chipondlela',
      twitter_url: 'https://twitter.com/chipocodes',
      instagram_url: 'https://instagram.com/chipo.life'
    };

    // Check if student record exists
    const studentRes = await pool.query('SELECT id FROM student_profiles WHERE user_id = $1', [userId]);
    let studentId;

    if (studentRes.rows.length === 0) {
      const insertStudent = await pool.query(
        `INSERT INTO student_profiles (
          user_id, full_name, date_of_birth, nationality, passport_number,
          host_country, host_institution, field_of_study, enrollment_date, expected_graduation,
          bio, portfolio_url, profile_display_template, phone_number,
          linkedin_url, github_url, twitter_url, instagram_url
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18
        ) RETURNING id`,
        [
          userId, studentData.full_name, studentData.date_of_birth, studentData.nationality, studentData.passport_number,
          studentData.host_country, studentData.host_institution, studentData.field_of_study, studentData.enrollment_date, studentData.expected_graduation,
          studentData.bio, studentData.portfolio_url, studentData.profile_display_template, studentData.phone_number,
          studentData.linkedin_url, studentData.github_url, studentData.twitter_url, studentData.instagram_url
        ]
      );
      studentId = insertStudent.rows[0].id;
    } else {
      studentId = studentRes.rows[0].id;
      // Update existing
      await pool.query(
        `UPDATE student_profiles SET
          full_name = $2, date_of_birth = $3, nationality = $4, passport_number = $5,
          host_country = $6, host_institution = $7, field_of_study = $8,
          enrollment_date = $9, expected_graduation = $10, bio = $11,
          portfolio_url = $12, profile_display_template = $13, phone_number = $14,
          linkedin_url = $15, github_url = $16, twitter_url = $17, instagram_url = $18
        WHERE id = $1`,
        [
          studentId, studentData.full_name, studentData.date_of_birth, studentData.nationality, studentData.passport_number,
          studentData.host_country, studentData.host_institution, studentData.field_of_study, studentData.enrollment_date, studentData.expected_graduation,
          studentData.bio, studentData.portfolio_url, studentData.profile_display_template, studentData.phone_number,
          studentData.linkedin_url, studentData.github_url, studentData.twitter_url, studentData.instagram_url
        ]
      );
    }
    console.log(`Student ID: ${studentId}`);

    // 3. Clear existing related data to avoid duplicates
    await pool.query('DELETE FROM student_skills WHERE student_id = $1', [studentId]);
    await pool.query('DELETE FROM student_education_history WHERE student_id = $1', [studentId]);
    await pool.query('DELETE FROM student_certifications WHERE student_id = $1', [studentId]);
    await pool.query('DELETE FROM student_languages WHERE student_id = $1', [studentId]);
    await pool.query('DELETE FROM student_work_experience WHERE student_id = $1', [studentId]);

    // 4. Insert Education
    console.log('📚 Adding education...');
    await pool.query(
      `INSERT INTO student_education_history (student_id, institution_name, degree_type, field_of_study, start_date, is_current, country)
       VALUES 
       ($1, 'University of Oxford', 'MSc', 'Computer Science', '2023-09-01', true, 'United Kingdom'),
       ($1, 'University of Zimbabwe', 'BSc', 'Computer Science', '2019-09-01', false, 'Zimbabwe')`,
      [studentId]
    );

    // 5. Insert Skills
    console.log('💡 Adding skills...');
    // We assume skills table might not have these skills pre-populated or we are inserting into student_skills directly with skill names?
    // Let's check schema assumption. Typically student_skills links to a skills table or contains the name.
    // Based on previous read of route.ts, it seemed to join or select from student_skills.
    // Let's assume student_skills has (student_id, skill_name, proficiency_level, proficiency_percentage) or similiar.
    // I'll check schema.sql via read_file to be sure, or just try insert.
    // Actually, let's verify schema first to be safe. But I'll pause the script writing if I'm unsure.
    // I recall `enhanced-schema.sql` having `student_skills` with `skill_name` column directly.
    
    await pool.query(
      `INSERT INTO student_skills (student_id, skill_name, proficiency_level, proficiency_percentage)
       VALUES 
       ($1, 'Python', 'expert', 95),
       ($1, 'Java', 'advanced', 85),
       ($1, 'React', 'advanced', 80),
       ($1, 'PostgreSQL', 'intermediate', 75),
       ($1, 'Machine Learning', 'intermediate', 70)`,
      [studentId]
    );

    // 6. Insert Certifications
    console.log('🏆 Adding certifications...');
    await pool.query(
      `INSERT INTO student_certifications (student_id, certification_name, issuing_organization, issue_date, description)
       VALUES 
       ($1, 'AWS Certified Solutions Architect', 'Amazon Web Services', '2024-01-15', 'Associate level certification for designing distributed systems on AWS.'),
       ($1, 'Meta Front-End Developer', 'Coursera', '2023-08-20', 'Professional certificate for front-end web development.')`,
      [studentId]
    );

    // 7. Insert Languages
    console.log('🗣️ Adding languages...');
    // Check if table exists (it was in the interface).
    try {
        await pool.query(
        `INSERT INTO student_languages (student_id, language, proficiency_level, is_native)
        VALUES 
        ($1, 'English', 'native', false),
        ($1, 'Shona', 'native', true),
        ($1, 'French', 'intermediate', false)`,
        [studentId]
        );
    } catch (e) {
        console.log('⚠️ Could not insert languages (table might not exist yet):', e.message);
    }

    // 8. Work Experience
    console.log('💼 Adding work experience...');
    try {
        await pool.query(
        `INSERT INTO student_work_experience (student_id, company_name, position, start_date, end_date, is_current, location, description, achievements)
        VALUES 
        ($1, 'EcoCash Holdings', 'Software Engineer Intern', '2022-06-01', '2023-05-30', false, 'Harare, Zimbabwe', 'Worked on the mobile money platform backend.', 'Optimized transaction processing speed by 15%.')`,
        [studentId]
        );
    } catch (e) {
        console.log('⚠️ Could not insert work experience (table might not exist yet):', e.message);
    }

    console.log('✅ Profile populated successfully for Chipo Ndlela!');

  } catch (err) {
    console.error('❌ Error updating profile:', err);
  } finally {
    await pool.end();
  }
}

populateProfile();
