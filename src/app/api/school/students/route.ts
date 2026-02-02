import { auth } from '@/lib/auth/auth.provider';
import { default as pool } from '@/lib/db/client';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    console.log('[API] GET /api/school/students called');
    
    const session = await auth();
    console.log('[API] Session user:', session?.user?.id);
    
    if (!session || !session.user?.id) {
      console.log('[API] No session for students');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get school for this user
    const schoolResult = await pool.query(`
      SELECT school_id FROM school_users
      WHERE user_id = $1
      LIMIT 1
    `, [session.user.id]);

    console.log('[API] School lookup:', schoolResult.rows.length);

    if (schoolResult.rows.length === 0) {
      console.log('[API] No school found for students');
      return NextResponse.json({ error: 'No school found for this user' }, { status: 404 });
    }

    const schoolId = schoolResult.rows[0].school_id;
    console.log('[API] School ID:', schoolId);

    // Check for enrollment_id query parameter
    const url = new URL(req.url);
    const enrollmentId = url.searchParams.get('enrollment_id');

    let query = `
      SELECT 
        se.id as enrollment_id,
        sp.id as student_id,
        sp.full_name,
        sp.field_of_study,
        sp.nationality,
        se.degree_type,
        se.enrollment_status,
        se.enrollment_date,
        se.graduation_date,
        u.email
      FROM school_enrollments se
      INNER JOIN student_profiles sp ON se.student_id = sp.id
      INNER JOIN users u ON sp.user_id = u.id
      WHERE se.school_id = $1
    `;
    const params: any[] = [schoolId];

    if (enrollmentId) {
      query += ` AND se.id = $2`;
      params.push(enrollmentId);
    }

    query += ` ORDER BY sp.full_name`;

    // Get students enrolled at this school
    const studentsResult = await pool.query(query, params);

    console.log('[API] Students found:', studentsResult.rows.length);
    return NextResponse.json(studentsResult.rows);
  } catch (error) {
    console.error('[API] Error fetching students:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
