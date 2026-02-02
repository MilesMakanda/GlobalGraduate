#!/usr/bin/env node

const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres123@localhost:5432/abroadskills',
});

async function seedEmployers() {
  const client = await pool.connect();
  try {
    console.log('🌱 Adding sample employers...');

    // First, create employer user accounts if they don't exist
    const employers = [
      {
        email: 'techcorp@employers.com',
        companyName: 'TechCorp International',
        industry: 'Technology',
        companySize: '500-1000',
        website: 'https://techcorp.com',
        headquarters: 'USA',
      },
      {
        email: 'globalbank@employers.com',
        companyName: 'Global Banking Solutions',
        industry: 'Finance',
        companySize: '1000+',
        website: 'https://globalbank.com',
        headquarters: 'Switzerland',
      },
      {
        email: 'innovate@employers.com',
        companyName: 'Innovate Consulting',
        industry: 'Consulting',
        companySize: '200-500',
        website: 'https://innovate-consulting.com',
        headquarters: 'UK',
      },
      {
        email: 'greenergy@employers.com',
        companyName: 'GreenEnergy Solutions',
        industry: 'Energy',
        companySize: '100-200',
        website: 'https://greenenergy.com',
        headquarters: 'Germany',
      },
      {
        email: 'medcare@employers.com',
        companyName: 'MedCare Pharmaceutical',
        industry: 'Healthcare',
        companySize: '500-1000',
        website: 'https://medcare-pharma.com',
        headquarters: 'Canada',
      },
    ];

    for (const employer of employers) {
      // Check if user already exists
      const existingUser = await client.query(
        'SELECT id FROM users WHERE email = $1',
        [employer.email]
      );

      if (existingUser.rows.length === 0) {
        // Create user account
        const userResult = await client.query(
          `INSERT INTO users (email, password_hash, role, is_verified, created_at, updated_at)
           VALUES ($1, $2, 'employer', true, NOW(), NOW())
           RETURNING id`,
          [employer.email, '$2a$10$dummy'] // Dummy password hash for demo
        );

        const userId = userResult.rows[0].id;

        // Create employer profile
        await client.query(
          `INSERT INTO employer_profiles (user_id, company_name, industry, company_size, website, headquarters, created_at, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())`,
          [
            userId,
            employer.companyName,
            employer.industry,
            employer.companySize,
            employer.website,
            employer.headquarters,
          ]
        );

        console.log(`✅ Added employer: ${employer.companyName}`);
      } else {
        console.log(`⏭️  Employer already exists: ${employer.email}`);
      }
    }

    console.log('✅ Sample employers seeding completed!');
  } catch (err) {
    console.error('❌ Error seeding employers:', err);
    process.exit(1);
  } finally {
    client.release();
    pool.end();
  }
}

seedEmployers();
