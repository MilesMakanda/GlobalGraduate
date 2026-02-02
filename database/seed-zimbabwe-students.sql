-- Insert Zimbabwe Students in China
-- This script adds 4 students from Zimbabwe studying in China

-- First, insert the users
INSERT INTO users (email, password_hash, role, created_at, updated_at) 
VALUES 
  ('tendai.murowa@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW()),
  ('chipo.ndlela@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW()),
  ('tatiana.mhandu@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW()),
  ('prince.mapfumo@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS8g.x2R4rvBm', 'student', NOW(), NOW())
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
  u.email,
  CASE 
    WHEN email = 'tendai.murowa@example.com' THEN 'Computer Science'
    WHEN email = 'chipo.ndlela@example.com' THEN 'Material Sciences & Engineering'
    WHEN email = 'tatiana.mhandu@example.com' THEN 'Business Management'
    WHEN email = 'prince.mapfumo@example.com' THEN 'International Banking & Finance'
  END,
  CASE 
    WHEN email = 'tendai.murowa@example.com' THEN 'Beijing University of Technology'
    WHEN email = 'chipo.ndlela@example.com' THEN 'Tsinghua University'
    WHEN email = 'tatiana.mhandu@example.com' THEN 'Xiamen University'
    WHEN email = 'prince.mapfumo@example.com' THEN 'Shanghai University of Finance & Economics'
  END,
  'China',
  CASE 
    WHEN email = 'tendai.murowa@example.com' THEN '2027-06-30'::date
    WHEN email = 'chipo.ndlela@example.com' THEN '2027-07-30'::date
    WHEN email = 'tatiana.mhandu@example.com' THEN '2027-08-30'::date
    WHEN email = 'prince.mapfumo@example.com' THEN '2027-05-30'::date
  END,
  CASE 
    WHEN email = 'tendai.murowa@example.com' THEN 'Passionate software developer specializing in AI and machine learning. Bilingual in English and Mandarin Chinese with strong technical communication skills.'
    WHEN email = 'chipo.ndlela@example.com' THEN 'Research-focused scholar exploring advanced materials and nanotechnology. Fluent in Mandarin Chinese and actively engaged in collaborative research projects with Chinese professors.'
    WHEN email = 'tatiana.mhandu@example.com' THEN 'Strategic business leader with experience in cross-cultural management. Proficient in Mandarin Chinese and focused on bridging business opportunities between Africa and Asia.'
    WHEN email = 'prince.mapfumo@example.com' THEN 'Finance enthusiast specializing in international banking and investment strategies. Native fluency in Mandarin Chinese and deep understanding of Chinese financial markets.'
  END,
  'Zimbabwean',
  NOW(),
  NOW()
FROM users u
WHERE email IN ('tendai.murowa@example.com', 'chipo.ndlela@example.com', 'tatiana.mhandu@example.com', 'prince.mapfumo@example.com')
AND NOT EXISTS (
  SELECT 1 FROM student_profiles sp WHERE sp.user_id = u.id
);

-- Insert skills for all students
-- Tendai Murowa skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, 'Chinese (Mandarin)', 'expert', NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'tendai.murowa@example.com';

INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('Python', 'expert'),
  ('JavaScript', 'advanced'),
  ('Machine Learning', 'advanced'),
  ('C++', 'intermediate')
) AS skills(skill, level)
WHERE u.email = 'tendai.murowa@example.com';

-- Chipo Ndlela skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('Chinese (Mandarin)', 'expert'),
  ('Laboratory Analysis', 'expert'),
  ('Materials Testing', 'advanced'),
  ('Research Methodology', 'advanced'),
  ('MATLAB', 'intermediate')
) AS skills(skill, level)
WHERE u.email = 'chipo.ndlela@example.com';

-- Tatiana Mhandu skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('Chinese (Mandarin)', 'expert'),
  ('Strategic Planning', 'expert'),
  ('Business Analysis', 'advanced'),
  ('Team Leadership', 'advanced'),
  ('Financial Management', 'intermediate')
) AS skills(skill, level)
WHERE u.email = 'tatiana.mhandu@example.com';

-- Prince Mapfumo skills
INSERT INTO student_skills (student_id, skill_name, proficiency_level, created_at)
SELECT sp.id, skill, level, NOW()
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
CROSS JOIN (VALUES 
  ('Chinese (Mandarin)', 'expert'),
  ('Financial Analysis', 'expert'),
  ('Investment Strategy', 'advanced'),
  ('Banking Systems', 'advanced'),
  ('Risk Management', 'intermediate')
) AS skills(skill, level)
WHERE u.email = 'prince.mapfumo@example.com';

-- ============================================
-- INSERT ZIMBABWE EMBASSY IN CHINA
-- ============================================

-- Zimbabwe Embassy in China (for Zimbabwean citizens studying in China)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info, created_at, updated_at) 
VALUES 
  ('Zimbabwe', 'China', 'ZW', 'Zimbabwe Embassy in Beijing', 'No. 7, Dong San Jie, San Li Tun, Beijing 100600', 'phone: +86 10 6532 3795 | email: zimbeijing@mfa.gov.zw', NOW(), NOW())
ON CONFLICT DO NOTHING;
