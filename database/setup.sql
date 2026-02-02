-- Database setup for AbroadSkills

-- Create user if not exists
CREATE USER abroadskills_user WITH PASSWORD 'postgres123';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE abroadskills TO abroadskills_user;

-- Connect to database and set permissions
\c abroadskills

-- Grant schema permissions
GRANT USAGE ON SCHEMA public TO abroadskills_user;
GRANT CREATE ON SCHEMA public TO abroadskills_user;
