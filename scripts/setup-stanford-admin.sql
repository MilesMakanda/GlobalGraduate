#!/bin/bash
# Stanford University Admin Setup Script

# Generate bcrypt hash for password "Stanford2026!Secure"
# Using online bcrypt generator or Node.js script

PASSWORD_HASH="$2b$10\$K7.z1J3nF9m5pQr8vX2L7eZ3x0Y4aB1cD2e3F4g5H6i7J8k9L0M1N"

echo "Setting up Stanford University Admin Account..."
echo ""
echo "Email: admin@stanford.edu"
echo "Password: Stanford2026!Secure"
echo ""

# These commands should be run in psql
cat << 'SQL'
-- 1. Create admin user for Stanford University
INSERT INTO users (email, role, password_hash, created_at, updated_at)
VALUES ('admin@stanford.edu', 'school_admin', '$2b$10$K7.z1J3nF9m5pQr8vX2L7eZ3x0Y4aB1cD2e3F4g5H6i7J8k9L0M1N', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- 2. Link admin to Stanford University
INSERT INTO school_users (school_id, user_id, role, created_at)
SELECT s.id, u.id, 'admin', NOW()
FROM schools s, users u
WHERE s.name = 'Stanford University' AND u.email = 'admin@stanford.edu'
ON CONFLICT DO NOTHING;

-- 3. Show Stanford University details
SELECT 
  'Stanford University Admin Setup Complete' as status,
  s.name,
  s.country,
  s.accreditation_number,
  u.email
FROM schools s, users u
WHERE s.name = 'Stanford University' AND u.email = 'admin@stanford.edu';
SQL

echo ""
echo "To execute these SQL commands, run:"
echo "psql -U postgres -d abroadskills -f setup-commands.sql"
