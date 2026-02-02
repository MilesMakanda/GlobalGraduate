-- Migration: Add contact information fields to student_profiles
-- This script adds phone number and social media URL fields to the student_profiles table

ALTER TABLE student_profiles 
ADD COLUMN IF NOT EXISTS phone_number VARCHAR(20),
ADD COLUMN IF NOT EXISTS twitter_url VARCHAR(500),
ADD COLUMN IF NOT EXISTS linkedin_url VARCHAR(500),
ADD COLUMN IF NOT EXISTS github_url VARCHAR(500),
ADD COLUMN IF NOT EXISTS instagram_url VARCHAR(500);

-- Create index for phone_number for faster lookups if needed
CREATE INDEX IF NOT EXISTS idx_student_profiles_phone_number ON student_profiles(phone_number);
