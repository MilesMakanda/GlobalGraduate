-- AbroadSkills Sample Data Seed Script
-- Insert generic test data for all key entities

-- ============================================
-- 1. INSERT TEST USERS
-- ============================================

-- Student users
INSERT INTO users (email, password_hash, role) VALUES
('john.smith@example.com', '$2a$10$YourHashedPasswordHere1', 'student'),
('emma.wilson@example.com', '$2a$10$YourHashedPasswordHere2', 'student'),
('raj.patel@example.com', '$2a$10$YourHashedPasswordHere3', 'student');

-- School admin users
INSERT INTO users (email, password_hash, role) VALUES
('admin@oxforduni.edu', '$2a$10$YourHashedPasswordHere4', 'school_admin'),
('admin@harvard.edu', '$2a$10$YourHashedPasswordHere5', 'school_admin');

-- Embassy officials
INSERT INTO users (email, password_hash, role) VALUES
('official@us-embassy.gov', '$2a$10$YourHashedPasswordHere6', 'embassy_official'),
('official@uk-embassy.gov', '$2a$10$YourHashedPasswordHere7', 'embassy_official');

-- Employer users
INSERT INTO users (email, password_hash, role) VALUES
('hr@techcorp.com', '$2a$10$YourHashedPasswordHere8', 'employer'),
('hr@globalbank.com', '$2a$10$YourHashedPasswordHere9', 'employer');

-- ============================================
-- 2. INSERT STUDENT PROFILES
-- ============================================

INSERT INTO student_profiles (user_id, full_name, date_of_birth, nationality, passport_number, host_country, host_institution, field_of_study, enrollment_date, expected_graduation, bio, created_at)
SELECT id, 'John Smith', '2001-05-15', 'Canadian', 'CA123456789', 'United Kingdom', 'University of Oxford', 'Computer Science', '2022-09-01', '2026-06-30', 'Passionate about AI and machine learning', NOW()
FROM users WHERE email = 'john.smith@example.com';

INSERT INTO student_profiles (user_id, full_name, date_of_birth, nationality, passport_number, host_country, host_institution, field_of_study, enrollment_date, expected_graduation, bio, created_at)
SELECT id, 'Emma Wilson', '2002-03-22', 'Australian', 'AU987654321', 'United States', 'Harvard University', 'Business Administration', '2022-08-15', '2026-05-31', 'International business and entrepreneurship enthusiast', NOW()
FROM users WHERE email = 'emma.wilson@example.com';

INSERT INTO student_profiles (user_id, full_name, date_of_birth, nationality, passport_number, host_country, host_institution, field_of_study, enrollment_date, expected_graduation, bio, created_at)
SELECT id, 'Raj Patel', '2001-11-08', 'Indian', 'IN456789123', 'Canada', 'University of Toronto', 'Engineering', '2023-01-01', '2027-04-30', 'Focused on sustainable engineering solutions', NOW()
FROM users WHERE email = 'raj.patel@example.com';

-- ============================================
-- 3. INSERT STUDENT SKILLS
-- ============================================

INSERT INTO student_skills (student_id, skill_name, proficiency_level, date_acquired)
SELECT sp.id, 'Python', 'advanced', '2020-06-15'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'john.smith@example.com';

INSERT INTO student_skills (student_id, skill_name, proficiency_level, date_acquired)
SELECT sp.id, 'Machine Learning', 'intermediate', '2021-09-01'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'john.smith@example.com';

INSERT INTO student_skills (student_id, skill_name, proficiency_level, date_acquired)
SELECT sp.id, 'Business Strategy', 'advanced', '2020-01-15'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'emma.wilson@example.com';

INSERT INTO student_skills (student_id, skill_name, proficiency_level, date_acquired)
SELECT sp.id, 'Financial Analysis', 'intermediate', '2021-03-20'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'emma.wilson@example.com';

INSERT INTO student_skills (student_id, skill_name, proficiency_level, date_acquired)
SELECT sp.id, 'Java', 'expert', '2019-06-01'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'raj.patel@example.com';

INSERT INTO student_skills (student_id, skill_name, proficiency_level, date_acquired)
SELECT sp.id, 'CAD Software', 'advanced', '2020-09-15'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'raj.patel@example.com';

-- ============================================
-- 4. INSERT SCHOOLS
-- ============================================

INSERT INTO schools (name, country, accreditation_number, website) VALUES
('University of Oxford', 'United Kingdom', 'ACC-OX-2024', 'https://www.ox.ac.uk'),
('Harvard University', 'United States', 'ACC-HV-2024', 'https://www.harvard.edu'),
('University of Toronto', 'Canada', 'ACC-UT-2024', 'https://www.utoronto.ca'),
('University of Cape Town', 'South Africa', 'ACC-UCT-2024', 'https://www.uct.ac.za'),
('Stellenbosch University', 'South Africa', 'ACC-SU-2024', 'https://www.sun.ac.za'),
('University of the Witwatersrand', 'South Africa', 'ACC-WITS-2024', 'https://www.wits.ac.za'),
('University of Pretoria', 'South Africa', 'ACC-UP-2024', 'https://www.up.ac.za');

-- ============================================
-- 5. INSERT SCHOOL ENROLLMENTS
-- ============================================

INSERT INTO school_enrollments (school_id, student_id, enrollment_status, enrollment_date, graduation_date, degree_type)
SELECT s.id, sp.id, 'current', '2022-09-01', '2026-06-30', 'Bachelor of Science'
FROM schools s
JOIN student_profiles sp ON sp.user_id IN (SELECT id FROM users WHERE email = 'john.smith@example.com')
WHERE s.name = 'University of Oxford';

INSERT INTO school_enrollments (school_id, student_id, enrollment_status, enrollment_date, graduation_date, degree_type)
SELECT s.id, sp.id, 'current', '2022-08-15', '2026-05-31', 'Master of Business Administration'
FROM schools s
JOIN student_profiles sp ON sp.user_id IN (SELECT id FROM users WHERE email = 'emma.wilson@example.com')
WHERE s.name = 'Harvard University';

INSERT INTO school_enrollments (school_id, student_id, enrollment_status, enrollment_date, graduation_date, degree_type)
SELECT s.id, sp.id, 'current', '2023-01-01', '2027-04-30', 'Bachelor of Applied Science'
FROM schools s
JOIN student_profiles sp ON sp.user_id IN (SELECT id FROM users WHERE email = 'raj.patel@example.com')
WHERE s.name = 'University of Toronto';

-- ============================================
-- 6. INSERT EMBASSIES
-- ============================================

-- United States Embassy in UK (for US citizens studying in UK)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info) VALUES
('United States', 'United Kingdom', 'US', 'United States Embassy in London', '33 Nine Elms Lane, London', 'phone: +44 20 7499 9000 | email: contact@us-embassy.gov');

-- British Embassy in USA (for UK citizens studying in USA)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info) VALUES
('United Kingdom', 'United States', 'GB', 'British Embassy in Washington DC', '3100 Massachusetts Avenue NW, Washington, DC', 'phone: +1 202 588 6500 | email: contact@uk-embassy.gov');

-- Canadian Embassy in USA (for Canadian citizens studying in USA)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info) VALUES
('Canada', 'United States', 'CA', 'Canadian Embassy in Washington DC', '501 Pennsylvania Avenue NW, Washington, DC', 'phone: +1 202 682 1740 | email: contact@canada-embassy.gov');

-- Indian Embassy in Canada (for Indian citizens studying in Canada)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info) VALUES
('India', 'Canada', 'IN', 'High Commission of India in Ottawa', '10 Springfield Road, Ottawa', 'phone: +1 613 744 3751 | email: contact@india-embassy.ca');

-- Australian Embassy in UK (for Australian citizens studying in UK)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info) VALUES
('Australia', 'United Kingdom', 'AU', 'Australian High Commission in London', 'Strand, London', 'phone: +44 20 7379 4334 | email: contact@australia-embassy.gov.uk');

-- Zambia Embassy in South Africa (for Zambian citizens studying in South Africa)
INSERT INTO embassies (represented_country, host_country, country_code, embassy_name, location, contact_info) VALUES
('Zambia', 'South Africa', 'ZM', 'High Commission of Zambia in Pretoria', '5 Lusaka Road, Waterkloof, Pretoria', 'phone: +27 12 452 1795 | email: zambiaemb@mfa.gov.zm');

-- ============================================
-- 7. INSERT EMBASSY USERS
-- ============================================

INSERT INTO embassy_users (embassy_id, user_id, role)
SELECT e.id, u.id, 'official'
FROM embassies e
JOIN users u ON u.email = 'official@us-embassy.gov'
WHERE e.country_code = 'US';

INSERT INTO embassy_users (embassy_id, user_id, role)
SELECT e.id, u.id, 'official'
FROM embassies e
JOIN users u ON u.email = 'official@uk-embassy.gov'
WHERE e.country_code = 'GB';

-- ============================================
-- 8. INSERT EMPLOYER PROFILES
-- ============================================

INSERT INTO employer_profiles (user_id, company_name, industry, company_size, website, headquarters)
SELECT u.id, 'TechCorp Global', 'Technology', '1000-5000', 'https://techcorp.com', 'San Francisco, USA'
FROM users u
WHERE u.email = 'hr@techcorp.com';

INSERT INTO employer_profiles (user_id, company_name, industry, company_size, website, headquarters)
SELECT u.id, 'Global Bank International', 'Finance', '5000+', 'https://globalbank.com', 'New York, USA'
FROM users u
WHERE u.email = 'hr@globalbank.com';

-- ============================================
-- 9. INSERT JOB POSTINGS
-- ============================================

INSERT INTO job_postings (employer_id, title, description, required_skills, location, salary_range, closing_date, status)
SELECT ep.id, 'Senior Software Engineer', 'Looking for experienced software engineer with expertise in cloud technologies', '{"Python", "AWS", "Docker"}', 'San Francisco, USA', '$120,000 - $160,000', '2026-02-28', 'open'
FROM employer_profiles ep
JOIN users u ON ep.user_id = u.id
WHERE u.email = 'hr@techcorp.com';

INSERT INTO job_postings (employer_id, title, description, required_skills, location, salary_range, closing_date, status)
SELECT ep.id, 'Business Analyst', 'Seeking analytical mind to join our financial services team', '{"Excel", "SQL", "Data Analysis"}', 'New York, USA', '$80,000 - $110,000', '2026-02-15', 'open'
FROM employer_profiles ep
JOIN users u ON ep.user_id = u.id
WHERE u.email = 'hr@globalbank.com';

INSERT INTO job_postings (employer_id, title, description, required_skills, location, salary_range, closing_date, status)
SELECT ep.id, 'Full Stack Developer', 'Join our development team to build next-gen applications', '{"JavaScript", "React", "Node.js"}', 'San Francisco, USA', '$100,000 - $140,000', '2026-03-15', 'open'
FROM employer_profiles ep
JOIN users u ON ep.user_id = u.id
WHERE u.email = 'hr@techcorp.com';

-- ============================================
-- 10. INSERT JOB APPLICATIONS
-- ============================================

INSERT INTO job_applications (job_posting_id, student_id, status, cover_letter)
SELECT jp.id, sp.id, 'applied', 'I am very interested in this opportunity as it aligns with my career goals.'
FROM job_postings jp
JOIN employer_profiles ep ON jp.employer_id = ep.id
JOIN users u ON ep.user_id = u.id
JOIN student_profiles sp ON sp.user_id IN (SELECT id FROM users WHERE email = 'john.smith@example.com')
WHERE u.email = 'hr@techcorp.com' AND jp.title = 'Senior Software Engineer';

INSERT INTO job_applications (job_posting_id, student_id, status, cover_letter)
SELECT jp.id, sp.id, 'under_review', 'My background in business administration makes me a perfect fit.'
FROM job_postings jp
JOIN employer_profiles ep ON jp.employer_id = ep.id
JOIN users u ON ep.user_id = u.id
JOIN student_profiles sp ON sp.user_id IN (SELECT id FROM users WHERE email = 'emma.wilson@example.com')
WHERE u.email = 'hr@globalbank.com' AND jp.title = 'Business Analyst';

-- ============================================
-- 11. INSERT STUDENT ACCOMPLISHMENTS
-- ============================================

INSERT INTO student_accomplishments (student_id, title, description, date)
SELECT sp.id, 'Dean''s List Recognition', 'Recognized for academic excellence in Fall 2023', '2023-12-15'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'john.smith@example.com';

INSERT INTO student_accomplishments (student_id, title, description, date)
SELECT sp.id, 'International Business Case Competition Winner', 'Won the 2023 International Business Case Competition', '2023-11-20'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'emma.wilson@example.com';

INSERT INTO student_accomplishments (student_id, title, description, date)
SELECT sp.id, 'Engineering Project Excellence Award', 'Award for outstanding sustainable engineering project', '2023-10-10'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'raj.patel@example.com';

-- ============================================
-- 12. INSERT CITIZEN TRACKING
-- ============================================

-- Track Canadian citizen (John Smith) studying in UK with US Embassy
INSERT INTO citizen_tracking (embassy_id, user_id, citizenship_verified, verified_date, verification_document)
SELECT e.id, u.id, false, NULL, NULL
FROM embassies e
JOIN users u ON u.email = 'john.smith@example.com'
WHERE e.represented_country = 'Canada' AND e.host_country = 'United Kingdom';

-- Track Australian citizen (Emma Wilson) studying in USA with Australian Embassy
INSERT INTO citizen_tracking (embassy_id, user_id, citizenship_verified, verified_date, verification_document)
SELECT e.id, u.id, false, NULL, NULL
FROM embassies e
JOIN users u ON u.email = 'emma.wilson@example.com'
WHERE e.represented_country = 'Australia' AND e.host_country = 'United Kingdom';

-- Track Indian citizen (Raj Patel) studying in Canada with Indian Embassy
INSERT INTO citizen_tracking (embassy_id, user_id, citizenship_verified, verified_date, verification_document)
SELECT e.id, u.id, true, NOW(), 'https://documents.example.com/passport-raj-patel.pdf'
FROM embassies e
JOIN users u ON u.email = 'raj.patel@example.com'
WHERE e.represented_country = 'India' AND e.host_country = 'Canada';
FROM embassies e
JOIN users u ON u.email = 'emma.wilson@example.com'
WHERE e.country_code = 'US';

-- ============================================
-- SUMMARY: Sample Data Added
-- ============================================
-- 3 Students with complete profiles and skills
-- 2 Schools with enrollments
-- 2 Embassies with embassy officials
-- 2 Employers with job postings
-- 3 Job applications
-- Student accomplishments
-- Citizenship tracking records
