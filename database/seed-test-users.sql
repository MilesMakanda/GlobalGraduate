-- Insert test users for all roles
-- Password: password (hashed with bcrypt)

INSERT INTO users (id, email, password_hash, role, created_at, updated_at)
VALUES 
  (gen_random_uuid(), 'student@example.com', '$2b$10$l4v3zyr1bFU6lPLPLtTZzOgXKt2Ek.bTgxVbnV3BQ7kTM78n09C1e', 'student', NOW(), NOW()),
  (gen_random_uuid(), 'school@example.com', '$2b$10$l4v3zyr1bFU6lPLPLtTZzOgXKt2Ek.bTgxVbnV3BQ7kTM78n09C1e', 'school_admin', NOW(), NOW()),
  (gen_random_uuid(), 'embassy@example.com', '$2b$10$l4v3zyr1bFU6lPLPLtTZzOgXKt2Ek.bTgxVbnV3BQ7kTM78n09C1e', 'embassy_official', NOW(), NOW()),
  (gen_random_uuid(), 'employer@example.com', '$2b$10$l4v3zyr1bFU6lPLPLtTZzOgXKt2Ek.bTgxVbnV3BQ7kTM78n09C1e', 'employer', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

SELECT 'Test users created successfully!' as status;
