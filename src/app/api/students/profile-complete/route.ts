import { query } from '@/lib/db/client';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth.provider';

/**
 * GET /api/students/profile-complete
 * Get complete student profile with all related data
 */
export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get main profile
    const profileResult = await query(`
      SELECT 
        sp.id as profile_id,
        sp.full_name,
        sp.date_of_birth,
        sp.nationality,
        sp.passport_number,
        sp.host_country,
        sp.host_institution,
        sp.field_of_study,
        sp.enrollment_date,
        sp.expected_graduation,
        sp.bio,
        sp.profile_photo_url,
        sp.portfolio_url,
        sp.profile_display_template,
        sp.phone_number,
        sp.twitter_url,
        sp.linkedin_url,
        sp.github_url,
        sp.instagram_url
      FROM student_profiles sp
      WHERE sp.user_id = $1
    `, [session.user.id]);

    if (profileResult.rows.length === 0) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    const profile = profileResult.rows[0];

    // Get skills
    const skillsResult = await query(`
      SELECT id, skill_name, proficiency_level, proficiency_percentage, created_at as date_acquired
      FROM student_skills
      WHERE student_id = $1
      ORDER BY skill_name
    `, [profile.profile_id]);

    // Get education history
    const educationResult = await query(`
      SELECT id, institution_name, degree_type, field_of_study, start_date, end_date, 
             is_current, gpa, achievements, country
      FROM student_education_history
      WHERE student_id = $1
      ORDER BY start_date DESC
    `, [profile.profile_id]);

    // Get certifications
    const certificationsResult = await query(`
      SELECT id, certification_name, issuing_organization, issue_date, expiry_date,
             credential_id, credential_url, description, skills_gained
      FROM student_certifications
      WHERE student_id = $1
      ORDER BY issue_date DESC
    `, [profile.profile_id]);

    // Get languages
    const languagesResult = await query(`
      SELECT id, language, proficiency_level, is_native
      FROM student_languages
      WHERE student_id = $1
      ORDER BY language
    `, [profile.profile_id]);

    // Get work experience
    const workResult = await query(`
      SELECT id, company_name, position, start_date, end_date, is_current,
             location, description, achievements, skills_used
      FROM student_work_experience
      WHERE student_id = $1
      ORDER BY start_date DESC
    `, [profile.profile_id]);

    return NextResponse.json({
      ...profile,
      skills: skillsResult.rows,
      education: educationResult.rows,
      certifications: certificationsResult.rows,
      languages: languagesResult.rows,
      workExperience: workResult.rows
    });

  } catch (error) {
    console.error('Error fetching complete profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/students/profile-complete
 * Update complete student profile with all sections
 */
export async function PUT(request: Request) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const {
      fullName,
      dateOfBirth,
      nationality,
      passportNumber,
      hostCountry,
      hostInstitution,
      fieldOfStudy,
      enrollmentDate,
      expectedGraduation,
      bio,
      portfolioUrl,
      profileDisplayTemplate = 'professional',
      phoneNumber,
      email,
      twitterUrl,
      linkedinUrl,
      githubUrl,
      instagramUrl,
      skills = [],
      education = [],
      certifications = [],
      languages = [],
      workExperience = []
    } = data;

    // Get student profile ID
    const profileResult = await query(`
      SELECT id FROM student_profiles WHERE user_id = $1
    `, [session.user.id]);

    if (profileResult.rows.length === 0) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    const profileId = profileResult.rows[0].id;

    // Update main profile
    await query(`
      UPDATE student_profiles
      SET full_name = $1, date_of_birth = $2, nationality = $3, passport_number = $4,
          host_country = $5, host_institution = $6, field_of_study = $7,
          enrollment_date = $8, expected_graduation = $9, bio = $10, portfolio_url = $11,
          profile_display_template = $12, phone_number = $13, twitter_url = $14,
          linkedin_url = $15, github_url = $16, instagram_url = $17, updated_at = CURRENT_TIMESTAMP
      WHERE id = $18
    `, [
      fullName, dateOfBirth, nationality, passportNumber,
      hostCountry, hostInstitution, fieldOfStudy,
      enrollmentDate, expectedGraduation, bio, portfolioUrl,
      profileDisplayTemplate, phoneNumber, twitterUrl,
      linkedinUrl, githubUrl, instagramUrl, profileId
    ]);

    // Update skills (delete existing and insert new)
    await query('DELETE FROM student_skills WHERE student_id = $1', [profileId]);
    
    for (const skill of skills) {
      if (skill.skill_name) {
        await query(`
          INSERT INTO student_skills (student_id, skill_name, proficiency_level, proficiency_percentage, date_acquired)
          VALUES ($1, $2, $3, $4, $5)
        `, [profileId, skill.skill_name, skill.proficiency_level, skill.proficiency_percentage, skill.date_acquired]);
      }
    }

    // Update education history
    await query('DELETE FROM student_education_history WHERE student_id = $1', [profileId]);
    
    for (const edu of education) {
      if (edu.institution_name) {
        await query(`
          INSERT INTO student_education_history 
          (student_id, institution_name, degree_type, field_of_study, start_date, end_date, is_current, gpa, achievements, country)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        `, [profileId, edu.institution_name, edu.degree_type, edu.field_of_study, 
            edu.start_date, edu.end_date, edu.is_current, edu.gpa, edu.achievements, edu.country]);
      }
    }

    // Update certifications
    await query('DELETE FROM student_certifications WHERE student_id = $1', [profileId]);
    
    for (const cert of certifications) {
      if (cert.certification_name) {
        await query(`
          INSERT INTO student_certifications 
          (student_id, certification_name, issuing_organization, issue_date, expiry_date, credential_id, credential_url, description, skills_gained)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `, [profileId, cert.certification_name, cert.issuing_organization, cert.issue_date, 
            cert.expiry_date, cert.credential_id, cert.credential_url, cert.description, cert.skills_gained]);
      }
    }

    // Update languages
    await query('DELETE FROM student_languages WHERE student_id = $1', [profileId]);
    
    for (const lang of languages) {
      if (lang.language) {
        await query(`
          INSERT INTO student_languages (student_id, language, proficiency_level, is_native)
          VALUES ($1, $2, $3, $4)
        `, [profileId, lang.language, lang.proficiency_level, lang.is_native]);
      }
    }

    // Update work experience
    await query('DELETE FROM student_work_experience WHERE student_id = $1', [profileId]);
    
    for (const work of workExperience) {
      if (work.company_name) {
        await query(`
          INSERT INTO student_work_experience 
          (student_id, company_name, position, start_date, end_date, is_current, location, description, achievements, skills_used)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        `, [profileId, work.company_name, work.position, work.start_date, work.end_date, 
            work.is_current, work.location, work.description, work.achievements, work.skills_used]);
      }
    }

    return NextResponse.json({ message: 'Profile updated successfully' });

  } catch (error) {
    console.error('Error updating complete profile:', error);
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
