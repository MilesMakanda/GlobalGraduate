import { query } from '@/lib/db/client';
import { NextResponse } from 'next/server';

/**
 * GET /api/students/[id]/profile
 * Fetch complete student profile including education, certifications, skills, etc.
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    const studentId = params.id;

    // Get basic student profile
    const profileResult = await query(`
      SELECT 
        u.id,
        u.email,
        sp.id as student_profile_id,
        sp.full_name,
        sp.nationality,
        sp.host_country,
        sp.host_institution,
        sp.field_of_study,
        sp.bio,
        sp.profile_photo_url,
        sp.portfolio_url,
        sp.enrollment_date,
        sp.expected_graduation,
        sp.phone_number,
        sp.twitter_url,
        sp.linkedin_url,
        sp.github_url,
        sp.instagram_url
      FROM users u
      LEFT JOIN student_profiles sp ON u.id = sp.user_id
      WHERE u.id = $1 AND u.role = 'student'
    `, [studentId]);

    if (profileResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    const student = profileResult.rows[0];

    // Get skills
    const skillsResult = await query(`
      SELECT 
        skill_name as "skillName",
        proficiency_level as "proficiencyLevel",
        proficiency_percentage as "proficiencyPercentage",
        date_acquired as "dateAcquired"
      FROM student_skills
      WHERE student_id = $1
      ORDER BY proficiency_percentage DESC, skill_name ASC
    `, [student.student_profile_id]);

    // Get Education
    const educationResult = await query(`
      SELECT 
        institution_name as "institutionName",
        degree_type as "degreeType",
        field_of_study as "fieldOfStudy",
        start_date as "startDate",
        end_date as "endDate",
        gpa,
        achievements,
        description,
        country
      FROM student_education_history
      WHERE student_id = $1
      ORDER BY start_date DESC
    `, [student.student_profile_id]).catch(err => {
      console.warn("Failed to fetch education", err.message);
      return { rows: [] };
    });

    // Get Certifications
    const certificationsResult = await query(`
      SELECT 
        certification_name as "name",
        issuing_organization as "issuingOrganization",
        issue_date as "issueDate",
        expiry_date as "expirationDate",
        credential_id as "credentialId",
        credential_url as "credentialUrl",
        description
      FROM student_certifications
      WHERE student_id = $1
      ORDER BY issue_date DESC
    `, [student.student_profile_id]).catch(err => {
        console.warn("Failed to fetch certifications", err.message);
        return { rows: [] };
    });

    // Get Languages
    const languagesResult = await query(`
        SELECT 
            language,
            proficiency_level as "proficiencyLevel",
            is_native as "isNative"
        FROM student_languages
        WHERE student_id = $1
    `, [student.student_profile_id]).catch(err => {
        console.warn("Failed to fetch languages", err.message);
        return { rows: [] };
    });

    // Get Work Experience
    const experienceResult = await query(`
        SELECT 
            company_name as "company",
            position,
            start_date as "startDate",
            end_date as "endDate",
            is_current as "isCurrent",
            location,
            description,
            achievements
        FROM student_work_experience
        WHERE student_id = $1
        ORDER BY start_date DESC
    `, [student.student_profile_id]).catch(err => {
        console.warn("Failed to fetch experience", err.message);
        return { rows: [] };
    });

    // Get accomplishments if table exists
    const accomplishmentsResult = await query(`
      SELECT 
        title,
        description,
        date_achieved as dateAchieved,
        category
      FROM student_accomplishments
      WHERE student_id = $1
      ORDER BY date_achieved DESC
    `, [student.student_profile_id]).catch(() => ({ rows: [] }));

    const completeProfile = {
      id: student.id,
      email: student.email,
      profileId: student.student_profile_id,
      fullName: student.full_name,
      nationality: student.nationality,
      hostCountry: student.host_country,
      hostInstitution: student.host_institution,
      fieldOfStudy: student.field_of_study,
      bio: student.bio,
      profilePhotoUrl: student.profile_photo_url,
      portfolioUrl: student.portfolio_url,
      enrollmentDate: student.enrollment_date,
      expectedGraduation: student.expected_graduation,
      phoneNumber: student.phone_number,
      twitterUrl: student.twitter_url,
      linkedinUrl: student.linkedin_url,
      githubUrl: student.github_url,
      instagramUrl: student.instagram_url,
      skills: skillsResult.rows,
      education: educationResult.rows,
      certifications: certificationsResult.rows,
      languages: languagesResult.rows,
      experience: experienceResult.rows,
      accomplishments: accomplishmentsResult.rows,
    };

    return NextResponse.json(completeProfile);
  } catch (error) {
    console.error('Error fetching student profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch student profile' },
      { status: 500 }
    );
  }
}