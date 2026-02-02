# Phase 3: Database Setup Guide

## Prerequisites

- PostgreSQL 12+ installed locally
- Node.js 18+ 
- psql CLI tool (comes with PostgreSQL)

---

## Step 1: Install PostgreSQL (If Not Already Installed)

### Windows
1. Download from https://www.postgresql.org/download/windows/
2. Run installer
3. Choose installation directory
4. Enter password for postgres superuser (remember this!)
5. Keep port as 5432 (default)
6. Complete installation

### Verify Installation
```powershell
psql --version
```

---

## Step 2: Create Development Database

### Open PostgreSQL Command Line
```powershell
psql -U postgres
```

### Create Database and User
```sql
-- Create database
CREATE DATABASE abroadskills;

-- Create application user
CREATE USER abroadskills_user WITH PASSWORD 'your-secure-password-here';

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE abroadskills TO abroadskills_user;

-- Connect to database
\c abroadskills

-- Grant schema permissions
GRANT USAGE ON SCHEMA public TO abroadskills_user;
GRANT CREATE ON SCHEMA public TO abroadskills_user;

-- Exit psql
\q
```

---

## Step 3: Configure Environment

### Create .env.local
Create a new file `.env.local` in the project root:

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-here-generate-with-openssl
NEXTAUTH_URL=http://localhost:3000

# Database Configuration
DATABASE_URL=postgresql://abroadskills_user:your-secure-password-here@localhost:5432/abroadskills
DATABASE_POOL_SIZE=10
DATABASE_IDLE_TIMEOUT=30000

# Node Environment
NODE_ENV=development
```

### Generate NEXTAUTH_SECRET
```powershell
# On Windows PowerShell
$bytes = [System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32)
[System.Convert]::ToHexString($bytes)
```

Copy the output and paste into `.env.local`:
```env
NEXTAUTH_SECRET=<paste-output-here>
```

### Example .env.local (Complete)
```env
NEXTAUTH_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://abroadskills_user:StrongPassword123!@localhost:5432/abroadskills
DATABASE_POOL_SIZE=10
DATABASE_IDLE_TIMEOUT=30000
NODE_ENV=development
```

---

## Step 4: Initialize Database Schema

### Install Dependencies (if not already done)
```powershell
cd C:\Users\Miles\abroadskills
npm install pg @types/pg
```

### Run Database Initialization
```powershell
# Create a simple initialization script
# First, let's verify the database connection

npm run dev
```

Then open another terminal and run:
```powershell
# Check database connection
npx ts-node scripts/setup-db.ts check
```

### If Connection Works
```powershell
# Initialize database with schema and demo users
npx ts-node scripts/setup-db.ts init
```

---

## Step 5: Verify Setup

### Check Database Connection
```powershell
psql -U abroadskills_user -d abroadskills -h localhost
```

### List All Tables
```sql
\dt
```

### Count Demo Users
```sql
SELECT email, role, first_name, last_name FROM users;
```

### Exit psql
```sql
\q
```

---

## Step 6: Start Development Server

```powershell
cd C:\Users\Miles\abroadskills
npm run dev
```

Visit http://localhost:3000 and test login:

| Email | Password | Role |
|-------|----------|------|
| student@example.com | password | Student |
| school@example.com | password | School Admin |
| embassy@example.com | password | Embassy |
| employer@example.com | password | Employer |

---

## Troubleshooting

### Error: "connect ECONNREFUSED 127.0.0.1:5432"
**Problem:** PostgreSQL is not running  
**Solution:** Start PostgreSQL service
```powershell
# Windows
net start postgresql-x64-15  # Replace 15 with your version
# Or use pgAdmin GUI
```

### Error: "role 'abroadskills_user' does not exist"
**Problem:** Database user was not created  
**Solution:** Create the user again via psql

### Error: "database 'abroadskills' does not exist"
**Problem:** Database was not created  
**Solution:** Create database via psql

### Error: "password authentication failed"
**Problem:** Wrong password or user credentials  
**Solution:** Check DATABASE_URL in .env.local

### Error: "NEXTAUTH_SECRET not configured"
**Problem:** Missing environment variable  
**Solution:** Add NEXTAUTH_SECRET to .env.local

### Error: "Table already exists" during init
**Problem:** Normal - tables already exist  
**Solution:** This is not an error, just informational. Database is ready.

---

## Database Commands Reference

### Connect to Database
```powershell
psql -U abroadskills_user -d abroadskills -h localhost
```

### Common SQL Queries

```sql
-- See all users
SELECT id, email, role, first_name, last_name, is_active, created_at FROM users;

-- See specific user
SELECT * FROM users WHERE email = 'student@example.com';

-- See table structure
\d users

-- Count records in table
SELECT COUNT(*) FROM users;

-- See all tables
\dt

-- Delete all data (careful!)
TRUNCATE users CASCADE;

-- Drop all tables (VERY CAREFUL!)
DROP TABLE IF EXISTS users CASCADE;
```

---

## Optional: GUI Database Management

### Option 1: pgAdmin (Recommended)
1. Download from https://www.pgadmin.org/download/
2. Install and launch
3. Right-click "Servers" → "Register Server"
4. Name: `abroadskills`
5. Host: `localhost`
6. Username: `abroadskills_user`
7. Password: (from .env.local)
8. Connect and explore

### Option 2: DBeaver
1. Download from https://dbeaver.io/download/
2. Install
3. Create new connection → PostgreSQL
4. Host: `localhost`
5. Port: `5432`
6. Database: `abroadskills`
7. Username: `abroadskills_user`
8. Password: (from .env.local)

---

## What's Next

Once database is set up and running:

1. ✅ **Database Integration** - COMPLETE
2. 🚀 **Profile Pages** - Next task
3. 📚 **Skills System** - After profiles
4. 🎓 **Accomplishments** - After skills
5. ✓️ **Credential Verification** - After profile setup
6. 💼 **Job System** - Employer features
7. 🔍 **Job Search** - Student features
8. 📡 **API Routes** - Final integration

---

## Security Notes

⚠️ **Important for Production:**

- Never commit `.env.local` to git
- Use strong passwords for database user
- Rotate NEXTAUTH_SECRET periodically
- Use connection pooling with proper limits
- Set up database backups
- Use RLS (Row Level Security) policies
- Audit database access logs

---

## Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [NextAuth.js Configuration](https://next-auth.js.org/configuration/options)
- [Connection Pooling Best Practices](https://www.postgresql.org/docs/current/runtime-config-connection.html)

---

## Next Steps

After successful database setup:

```powershell
# You should see this working
npm run dev

# In browser
# http://localhost:3000 → Login with student@example.com / password
# ✅ Should see Student Dashboard
```

Once confirmed working, continue to **Task 2: Profile Pages** 🚀
