-- Insert Zambia Students in South Africa
-- This script adds 4 students from Zambia studying in South Africa

-- First, insert the users
INSERT INTO users (email, password_hash, role, created_at, updated_at) 
VALUES 
  ('kavi.banda@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW()),
  ('sizwe.muleya@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW()),
  ('busisiwe.kalambo@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW()),
  ('thabo.mwale@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW())
ON CONFLICT DO NOTHING;

-- Insert student profiles
INSERT INTO student_profiles (
  user_id,
  full_name,
  field_of_study,
  host_institution,
  host_country,
  expected_graduation,
  bio,
  nationality,
  created_at,
  updated_at
)
SELECT 
  u.id,
  CASE 
    WHEN email = 'kavi.banda@example.com' THEN 'Kavi Banda'
    WHEN email = 'sizwe.muleya@example.com' THEN 'Sizwe Muleya'
    WHEN email = 'busisiwe.kalambo@example.com' THEN 'Busisiwe Kalambo'
    WHEN email = 'thabo.mwale@example.com' THEN 'Thabo Mwale'
  END,
  CASE 
    WHEN email = 'kavi.banda@example.com' THEN 'Mechanical Engineering'
    WHEN email = 'sizwe.muleya@example.com' THEN 'Business Administration'
    WHEN email = 'busisiwe.kalambo@example.com' THEN 'Data Science'
    WHEN email = 'thabo.mwale@example.com' THEN 'Medicine'
  END,
  CASE 
    WHEN email = 'kavi.banda@example.com' THEN 'University of Cape Town'
    WHEN email = 'sizwe.muleya@example.com' THEN 'Stellenbosch University'
    WHEN email = 'busisiwe.kalambo@example.com' THEN 'Wits University'
    WHEN email = 'thabo.mwale@example.com' THEN 'University of Pretoria'
  END,
  'South Africa',
  CASE 
    WHEN email = 'kavi.banda@example.com' THEN '2027-06-30'::date
    WHEN email = 'sizwe.muleya@example.com' THEN '2027-11-30'::date
    WHEN email = 'busisiwe.kalambo@example.com' THEN '2027-05-30'::date
    WHEN email = 'thabo.mwale@example.com' THEN '2028-12-20'::date
  END,
  CASE 
    WHEN email = 'kavi.banda@example.com' THEN 'Innovative engineering enthusiast with passion for sustainable infrastructure. Strong problem-solving skills and collaborative mindset.'
    WHEN email = 'sizwe.muleya@example.com' THEN 'Strategic business thinker with entrepreneurial ambitions. Focused on cross-border trade and African market development.'
    WHEN email = 'busisiwe.kalambo@example.com' THEN 'Data-driven professional passionate about AI and analytics. Committed to using technology to solve real-world challenges.'
    WHEN email = 'thabo.mwale@example.com' THEN 'Dedicated medical student with commitment to rural healthcare. Interested in public health policy and medical innovation.'
  END,
  'Zambian',
  NOW(),
  NOW()
FROM users u
WHERE email IN ('kavi.banda@example.com', 'sizwe.muleya@example.com', 'busisiwe.kalambo@example.com', 'thabo.mwale@example.com')
AND NOT EXISTS (
  SELECT 1 FROM student_profiles sp WHERE sp.user_id = u.id
);

-- Insert skills for all students
-- Kavi Banda skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('AutoCAD', 'expert'),
  ('MATLAB', 'advanced'),
  ('Structural Analysis', 'advanced'),
  ('Project Management', 'intermediate'),
  ('SolidWorks', 'advanced')
) AS skills(skill, level)
WHERE u.email = 'kavi.banda@example.com';

-- Sizwe Muleya skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('Strategic Planning', 'expert'),
  ('Supply Chain Management', 'advanced'),
  ('Market Analysis', 'advanced'),
  ('Financial Modeling', 'intermediate'),
  ('Business Analytics', 'advanced')
) AS skills(skill, level)
WHERE u.email = 'sizwe.muleya@example.com';

-- Busisiwe Kalambo skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('Python', 'expert'),
  ('Machine Learning', 'expert'),
  ('SQL', 'advanced'),
  ('Data Visualization', 'advanced'),
  ('TensorFlow', 'advanced')
) AS skills(skill, level)
WHERE u.email = 'busisiwe.kalambo@example.com';

-- Thabo Mwale skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('Clinical Diagnosis', 'advanced'),
  ('Medical Research', 'advanced'),
  ('Patient Care', 'advanced'),
  ('Pharmacology', 'intermediate'),
  ('Emergency Medicine', 'intermediate')
) AS skills(skill, level)
WHERE u.email = 'thabo.mwale@example.com';

-- ============================================
-- INSERT ZAMBIA EMBASSY IN SOUTH AFRICA
-- ============================================

-- Zambia Embassy in South Africa (for Zambian citizens studying in South Africa)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info, created_at, updated_at) 
VALUES 
  ('Zambia', 'South Africa', 'ZM', 'High Commission of Zambia in Pretoria', '5 Lusaka Road, Waterkloof, Pretoria', 'phone: +27 12 452 1795 | email: zambiaemb@mfa.gov.zm', NOW(), NOW())
ON CONFLICT DO NOTHING;
