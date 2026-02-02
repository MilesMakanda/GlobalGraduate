import { auth } from '@/lib/auth/auth.provider';
import { default as pool } from '@/lib/db/client';
import { NextResponse } from 'next/server';

// Enroll student in school (creates new student if doesn't exist)
export async function POST(request: Request) {
  try {
    const session = await auth();
    
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const {
      fullName,
      email,
      nationality,
      degreeType,
      fieldOfStudy,
      enrollmentStatus,
      enrollmentDate,
      graduationDate,
      schoolId,
    } = await request.json();

    // Validate required fields
    if (!fullName || !email || !degreeType) {
      return NextResponse.json(
        { error: 'Full name, email, and degree type are required' },
        { status: 400 }
      );
    }

    // Get school for this user if schoolId not provided
    let finalSchoolId = schoolId;
    let schoolData: any;
    if (!finalSchoolId) {
      const schoolResult = await pool.query(`
        SELECT school_id FROM school_users
        WHERE user_id = $1
        LIMIT 1
      `, [session.user.id]);

      if (schoolResult.rows.length === 0) {
        return NextResponse.json({ error: 'No school found for this user' }, { status: 404 });
      }

      finalSchoolId = schoolResult.rows[0].school_id;
    }

    // Get school details (name, country)
    const schoolDetailsResult = await pool.query(`
      SELECT id, name, country FROM schools WHERE id = $1
    `, [finalSchoolId]);

    if (schoolDetailsResult.rows.length === 0) {
      return NextResponse.json({ error: 'School not found' }, { status: 404 });
    }

    schoolData = schoolDetailsResult.rows[0];

    // Check if student with this email already exists
    let studentId: string;
    let studentResult = await pool.query(`
      SELECT sp.id
      FROM student_profiles sp
      INNER JOIN users u ON sp.user_id = u.id
      WHERE u.email = $1
    `, [email]);

    if (studentResult.rows.length > 0) {
      // Student exists, use their ID
      studentId = studentResult.rows[0].id;
    } else {
      // Create new student
      const userId = crypto.randomUUID();
      studentId = crypto.randomUUID();

      // Insert user
      await pool.query(`
        INSERT INTO users (id, email, password_hash, role, created_at)
        VALUES ($1, $2, $3, $4, NOW())
      `, [userId, email, '', 'student']);

      // Insert student profile
      await pool.query(`
        INSERT INTO student_profiles (
          id, user_id, full_name, nationality, field_of_study, host_institution, host_country, created_at
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
      `, [studentId, userId, fullName, nationality, fieldOfStudy, schoolData.name, schoolData.country]);
    }

    // Check if student is already enrolled at this school
    const checkEnrollment = await pool.query(`
      SELECT id FROM school_enrollments
      WHERE school_id = $1 AND student_id = $2
    `, [finalSchoolId, studentId]);

    if (checkEnrollment.rows.length > 0) {
      return NextResponse.json(
        { error: 'Student is already enrolled at this school' },
        { status: 400 }
      );
    }

    // Create enrollment
    const enrollmentId = crypto.randomUUID();
    const insertResult = await pool.query(`
      INSERT INTO school_enrollments (
        id, school_id, student_id, degree_type, 
        enrollment_status, enrollment_date, graduation_date, created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6::date, $7::date, NOW())
      RETURNING *
    `, [
      enrollmentId,
      finalSchoolId,
      studentId,
      degreeType,
      enrollmentStatus || 'current',
      enrollmentDate || new Date().toISOString().split('T')[0],
      graduationDate || null,
    ]);

    return NextResponse.json({
      success: true,
      data: insertResult.rows[0],
    });
  } catch (error) {
    console.error('Error enrolling student:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
