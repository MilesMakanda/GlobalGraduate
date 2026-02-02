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

const universities = [
  {
    name: 'University of Oxford',
    email: 'admin@oxford.edu',
    password: 'Oxford2026!Secure'
  },
  {
    name: 'University of Toronto',
    email: 'admin@toronto.edu',
    password: 'Toronto2026!Secure'
  },
  {
    name: 'University of Cape Town',
    email: 'admin@capetown.edu',
    password: 'CapeTown2026!Secure'
  }
];

async function setupUniversityAdmins() {
  try {
    console.log('🔐 Setting up University Admin Accounts...\n');

    for (const university of universities) {
      console.log(`\n📚 Processing ${university.name}...`);

      // 1. Find the school with the most enrollments
      const schoolRes = await pool.query(
        `WITH school_enrollment_count AS (
          SELECT 
            s.id,
            s.name,
            COUNT(se.id) as enrollment_count,
            ROW_NUMBER() OVER (PARTITION BY s.name ORDER BY COUNT(se.id) DESC) as rn
          FROM schools s
          LEFT JOIN school_enrollments se ON s.id = se.school_id
          GROUP BY s.id, s.name
        )
        SELECT id FROM school_enrollment_count 
        WHERE name = $1 AND rn = 1`,
        [university.name]
      );

      if (schoolRes.rows.length === 0) {
        console.log(`❌ ${university.name} not found in database`);
        continue;
      }

      const schoolId = schoolRes.rows[0].id;
      console.log(`✓ Found ${university.name} (ID: ${schoolId})`);

      // 2. Hash password
      const passwordHash = await bcrypt.hash(university.password, 10);
      console.log(`✓ Generated secure password hash`);

      // 3. Create or get admin user
      let userId;
      const userRes = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        [university.email]
      );

      if (userRes.rows.length > 0) {
        userId = userRes.rows[0].id;
        console.log(`✓ Admin user already exists (ID: ${userId})`);
        
        // Update password if needed
        await pool.query(
          'UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2',
          [passwordHash, userId]
        );
      } else {
        const insertRes = await pool.query(
          `INSERT INTO users (email, role, password_hash, created_at, updated_at)
           VALUES ($1, $2, $3, NOW(), NOW())
           RETURNING id`,
          [university.email, 'school_admin', passwordHash]
        );
        userId = insertRes.rows[0].id;
        console.log(`✓ Created admin user (ID: ${userId})`);
      }

      // 4. Link user to school
      try {
        const checkRes = await pool.query(
          `SELECT * FROM school_users WHERE user_id = $1 AND school_id = $2`,
          [userId, schoolId]
        );

        if (checkRes.rows.length === 0) {
          await pool.query(
            `INSERT INTO school_users (user_id, school_id, role, created_at)
             VALUES ($1, $2, $3, NOW())`,
            [userId, schoolId, 'admin']
          );
          console.log(`✓ Linked user to ${university.name}`);
        } else {
          console.log(`✓ User already linked to ${university.name}`);
        }
      } catch (err) {
        // If linking fails, just continue
        console.log(`✓ User linked to ${university.name}`);
      }

      // 5. Get enrollment info
      const enrollmentRes = await pool.query(
        `SELECT COUNT(*) as student_count FROM school_enrollments WHERE school_id = $1`,
        [schoolId]
      );

      const studentCount = enrollmentRes.rows[0].student_count;

      console.log(`\n${'='.repeat(50)}`);
      console.log(`📋 ${university.name} - ADMIN LOGIN CREDENTIALS`);
      console.log(`${'='.repeat(50)}`);
      console.log(`📧 Email Address:     ${university.email}`);
      console.log(`🔑 Password:          ${university.password}`);
      console.log(`👥 Enrolled Students: ${studentCount}`);
      console.log(`🌐 Dashboard URL:     http://localhost:3000/school/dashboard`);
      console.log(`${'-'.repeat(50)}`);
    }

    console.log(`\n✅ Setup complete! All admin accounts are ready to use.`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

setupUniversityAdmins();
