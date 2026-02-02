-- Additional tables for enhanced student profiles
-- Run this after the main schema

-- Education History Table
CREATE TABLE IF NOT EXISTS student_education_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id) ON DELETE CASCADE,
  institution_name VARCHAR(255) NOT NULL,
  degree_type VARCHAR(100), -- Bachelor's, Master's, PhD, Diploma, Certificate, etc.
  field_of_study VARCHAR(255),
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN DEFAULT FALSE,
  gpa VARCHAR(20), -- Can include letter grades or numeric
  achievements TEXT, -- Dean's list, honors, etc.
  country VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Certifications Table
CREATE TABLE IF NOT EXISTS student_certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id) ON DELETE CASCADE,
  certification_name VARCHAR(255) NOT NULL,
  issuing_organization VARCHAR(255) NOT NULL,
  issue_date DATE,
  expiry_date DATE,
  credential_id VARCHAR(255), -- Certificate ID/Number
  credential_url VARCHAR(500), -- Link to verify certificate
  description TEXT,
  skills_gained TEXT[], -- Array of skills gained from this certification
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Languages Table
CREATE TABLE IF NOT EXISTS student_languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id) ON DELETE CASCADE,
  language VARCHAR(100) NOT NULL,
  proficiency_level VARCHAR(50) CHECK (proficiency_level IN ('beginner', 'intermediate', 'advanced', 'native')),
  is_native BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Work Experience Table
CREATE TABLE IF NOT EXISTS student_work_experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id) ON DELETE CASCADE,
  company_name VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN DEFAULT FALSE,
  location VARCHAR(255),
  description TEXT,
  achievements TEXT,
  skills_used TEXT[], -- Array of skills used in this role
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Update student_skills table to include proficiency percentage
ALTER TABLE student_skills 
ADD COLUMN IF NOT EXISTS proficiency_percentage INTEGER CHECK (proficiency_percentage >= 0 AND proficiency_percentage <= 100);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_student_education_student_id ON student_education_history(student_id);
CREATE INDEX IF NOT EXISTS idx_student_certifications_student_id ON student_certifications(student_id);
CREATE INDEX IF NOT EXISTS idx_student_languages_student_id ON student_languages(student_id);
CREATE INDEX IF NOT EXISTS idx_student_work_experience_student_id ON student_work_experience(student_id);