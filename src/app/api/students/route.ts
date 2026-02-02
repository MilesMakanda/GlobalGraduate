import { query } from '@/lib/db/client';
import { NextResponse } from 'next/server';

/**
 * GET /api/students
 * Fetch all students with their profiles and skills
 */
export async function GET() {
  try {
    const result = await query(`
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
      WHERE u.role = 'student'
      ORDER BY sp.full_name
    `);

    // Fetch skills for each student
    const studentsWithSkills = await Promise.all(
      result.rows.map(async (student) => {
        const skillsResult = await query(
          `SELECT 
            id,
            skill_name as skillName,
            proficiency_level as proficiencyLevel,
            date_acquired as dateAcquired
          FROM student_skills
          WHERE student_id = $1
          ORDER BY skill_name`,
          [student.student_profile_id]
        );

        return {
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
          skills: skillsResult.rows.map(skill => ({
            id: skill.id,
            skillName: skill.skillname, // Map lowercase from DB to camelCase
            proficiencyLevel: skill.proficiencylevel,
            dateAcquired: skill.dateacquired
          })),
          // Determine category based on field of study
          category: getCategoryFromFieldOfStudy(student.field_of_study)
        };
      })
    );

    return NextResponse.json(studentsWithSkills);
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    );
  }
}

/**
 * Determine category from field of study
 */
function getCategoryFromFieldOfStudy(fieldOfStudy: string): string {
  if (!fieldOfStudy) return 'Other';
  
  const field = fieldOfStudy.toLowerCase();
  
  if (field.includes('computer') || field.includes('software') || 
      field.includes('programming') || field.includes('engineer') ||
      field.includes('technology') || field.includes('data') ||
      field.includes('it ') || field.includes('cyber')) {
    return 'Technology';
  }
  
  if (field.includes('business') || field.includes('management') ||
      field.includes('marketing') || field.includes('entrepreneurship') ||
      field.includes('finance') || field.includes('accounting')) {
    return 'Business & Economics';
  }
  
  if (field.includes('economics') || field.includes('finance') ||
      field.includes('banking') || field.includes('accounting')) {
    return 'Finance & Economics';
  }
  
  if (field.includes('science') || field.includes('biology') ||
      field.includes('chemistry') || field.includes('physics')) {
    return 'Natural Sciences';
  }
  
  if (field.includes('engineering') || field.includes('civil') ||
      field.includes('mechanical') || field.includes('electrical')) {
    return 'Engineering';
  }
  
  if (field.includes('health') || field.includes('medicine') ||
      field.includes('nursing') || field.includes('public health')) {
    return 'Healthcare';
  }
  
  if (field.includes('law') || field.includes('legal')) {
    return 'Law';
  }
  
  if (field.includes('art') || field.includes('design') ||
      field.includes('music') || field.includes('creative')) {
    return 'Arts & Design';
  }
  
  return 'Other';
}
