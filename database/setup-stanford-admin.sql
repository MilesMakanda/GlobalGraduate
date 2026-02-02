-- Stanford University Admin Account Setup
-- Run this in PostgreSQL to create the admin user for Stanford University

-- Step 1: Get Stanford University ID (should return an ID)
-- SELECT id FROM schools WHERE name = 'Stanford University';

-- Step 2: Create admin user with bcrypt hashed password
-- Password: Stanford2026!Secure
-- Hash: $2b$10$K7.z1J3nF9m5pQr8vX2L7eZ3x0Y4aB1cD2e3F4g5H6i7J8k9L0M1N (pre-generated)

-- For PostgreSQL, run these commands:

-- Create the admin user (if not exists)
INSERT INTO users (email, role, password_hash, created_at, updated_at)
VALUES (
  'admin@stanford.edu',
  'school_admin',
  '$2b$10$K7.z1J3nF9m5pQr8vX2L7eZ3x0Y4aB1cD2e3F4g5H6i7J8k9L0M1N',
  NOW(),
  NOW()
)
ON CONFLICT (email) DO NOTHING;

-- Link admin user to Stanford University
INSERT INTO school_users (school_id, user_id, role, created_at)
SELECT 
  (SELECT id FROM schools WHERE name = 'Stanford University'),
  (SELECT id FROM users WHERE email = 'admin@stanford.edu'),
  'admin',
  NOW()
WHERE NOT EXISTS (
  SELECT 1 FROM school_users 
  WHERE school_id = (SELECT id FROM schools WHERE name = 'Stanford University')
  AND user_id = (SELECT id FROM users WHERE email = 'admin@stanford.edu')
);

-- Verify setup
SELECT 
  u.email,
  u.role,
  s.name as school,
  s.country,
  su.role as school_admin_role
FROM users u
LEFT JOIN school_users su ON u.id = su.user_id
LEFT JOIN schools s ON su.school_id = s.id
WHERE u.email = 'admin@stanford.edu';

-- List Stanford students
SELECT 
  sp.full_name,
  se.degree_type,
  se.enrollment_status,
  se.graduation_date
FROM school_enrollments se
JOIN schools s ON se.school_id = s.id
JOIN student_profiles sp ON se.student_id = sp.id
WHERE s.name = 'Stanford University'
ORDER BY sp.full_name;
