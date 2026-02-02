const pg = require('pg');
const bcrypt = require('bcryptjs');

// Parse connection string from DATABASE_URL or use individual env vars
let pool;
if (process.env.DATABASE_URL) {
  pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL
  });
} else {
  pool = new pg.Pool({
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres123',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'abroadskills'
  });
}

const ADMIN_EMAIL = 'admin@stanford.edu';
const ADMIN_PASSWORD = 'Stanford2026!Secure';

async function setupStanfordAdmin() {
  try {
    console.log('🔐 Setting up Stanford University Admin Account...\n');

    // 1. Check if Stanford exists
    const schoolRes = await pool.query(
      'SELECT id FROM schools WHERE name = $1',
      ['Stanford University']
    );

    if (schoolRes.rows.length === 0) {
      throw new Error('Stanford University not found in database');
    }

    const schoolId = schoolRes.rows[0].id;
    console.log(`✓ Found Stanford University (ID: ${schoolId})`);

    // 2. Hash password
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    console.log(`✓ Generated secure password hash`);

    // 3. Create or get admin user
    let userId;
    const userRes = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [ADMIN_EMAIL]
    );

    if (userRes.rows.length > 0) {
      userId = userRes.rows[0].id;
      console.log(`✓ Admin user already exists (ID: ${userId})`);
    } else {
      const insertRes = await pool.query(
        `INSERT INTO users (email, role, password_hash, created_at, updated_at)
         VALUES ($1, $2, $3, NOW(), NOW())
         RETURNING id`,
        [ADMIN_EMAIL, 'school_admin', passwordHash]
      );
      userId = insertRes.rows[0].id;
      console.log(`✓ Created admin user (ID: ${userId})`);
    }

    // 4. Link admin to school
    await pool.query(
      `INSERT INTO school_users (school_id, user_id, role, created_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT DO NOTHING`,
      [schoolId, userId, 'admin']
    );
    console.log(`✓ Linked user to Stanford University`);

    // 5. Get enrolled students
    const studentsRes = await pool.query(
      `SELECT sp.full_name, se.degree_type, se.enrollment_status, se.graduation_date
       FROM school_enrollments se
       JOIN student_profiles sp ON se.student_id = sp.id
       WHERE se.school_id = $1
       ORDER BY sp.full_name`,
      [schoolId]
    );

    console.log('\n' + '='.repeat(70));
    console.log('📋 STANFORD UNIVERSITY - SCHOOL ADMIN LOGIN CREDENTIALS');
    console.log('='.repeat(70));
    console.log(`
📧 Email Address:     ${ADMIN_EMAIL}
🔑 Password:          ${ADMIN_PASSWORD}

🏫 Institution:       Stanford University
📍 Location:          United States
🌍 Accreditation:     ACCRED-002-US
👤 Role:              School Administrator

🌐 Dashboard URL:     http://localhost:3000/school/dashboard
📱 Add Student URL:   http://localhost:3000/school/add-student
    `);
    console.log('='.repeat(70));

    console.log('\n👥 STUDENTS ENROLLED AT STANFORD UNIVERSITY:\n');
    if (studentsRes.rows.length > 0) {
      studentsRes.rows.forEach((student, idx) => {
        console.log(`${idx + 1}. ${student.full_name}`);
        console.log(`   └─ Degree: ${student.degree_type}`);
        console.log(`   └─ Status: ${student.enrollment_status}`);
        console.log(`   └─ Graduation: ${student.graduation_date ? new Date(student.graduation_date).toLocaleDateString() : 'N/A'}`);
      });
      console.log(`\nTotal Enrolled: ${studentsRes.rows.length} students`);
    } else {
      console.log('No students enrolled at Stanford yet.');
    }

    console.log('\n✅ Setup complete! Account ready to use.\n');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    pool.end();
  }
}

setupStanfordAdmin();
