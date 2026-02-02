import { query } from '@/lib/db/client';

interface StudentProfile {
  id: string;
  full_name: string;
  field_of_study: string;
  host_institution: string;
  host_country: string;
  expected_graduation: string;
  bio: string;
  nationality: string;
}

interface StudentSkill {
  skill_name: string;
  proficiency_level: string;
}

interface StudentWithSkills extends StudentProfile {
  skills: StudentSkill[];
}

export async function GET(request: Request) {
  try {
    // Get query parameters for filtering
    const { searchParams } = new URL(request.url);
    const program = searchParams.get('program');
    const country = searchParams.get('country');
    const search = searchParams.get('search');

    // Build the query
    let sqlQuery = `
      SELECT 
        sp.id,
        sp.full_name,
        sp.field_of_study,
        sp.host_institution,
        sp.host_country,
        sp.expected_graduation,
        sp.bio,
        sp.nationality
      FROM student_profiles sp
      WHERE sp.host_country = 'China' AND sp.nationality = 'Zimbabwean'
    `;

    const params: any[] = [];

    // Filter by program
    if (program && program !== 'all') {
      sqlQuery += ` AND sp.field_of_study ILIKE $${params.length + 1}`;
      params.push(`%${program}%`);
    }

    // Filter by country of origin
    if (country === 'zimbabwe') {
      sqlQuery += ` AND sp.nationality = 'Zimbabwean'`;
    } else if (country === 'china') {
      sqlQuery += ` AND sp.host_country = 'China'`;
    }

    // Search filter
    if (search) {
      sqlQuery += ` AND (
        sp.full_name ILIKE $${params.length + 1}
        OR sp.field_of_study ILIKE $${params.length + 1}
        OR sp.host_institution ILIKE $${params.length + 1}
        OR sp.bio ILIKE $${params.length + 1}
      )`;
      const searchTerm = `%${search}%`;
      params.push(searchTerm);
    }

    sqlQuery += ` ORDER BY sp.full_name ASC`;

    // Fetch students
    const result = await query<StudentProfile>(sqlQuery, params);
    const students = result.rows;

    // Fetch skills for each student
    const studentsWithSkills: StudentWithSkills[] = await Promise.all(
      students.map(async (student) => {
        const skillsResult = await query<StudentSkill>(
          `SELECT skill_name, proficiency_level FROM student_skills 
           WHERE student_id = $1 
           ORDER BY 
             CASE proficiency_level 
               WHEN 'expert' THEN 1
               WHEN 'advanced' THEN 2
               WHEN 'intermediate' THEN 3
               WHEN 'beginner' THEN 4
             END`,
          [student.id]
        );
        return {
          ...student,
          skills: skillsResult.rows,
        };
      })
    );

    return Response.json({
      success: true,
      data: studentsWithSkills,
      count: studentsWithSkills.length,
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
