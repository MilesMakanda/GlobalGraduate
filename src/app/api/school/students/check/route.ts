import { default as pool } from '@/lib/db/client';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    const result = await pool.query(`
      SELECT sp.id, sp.full_name, sp.field_of_study
      FROM student_profiles sp
      INNER JOIN users u ON sp.user_id = u.id
      WHERE u.email = $1
    `, [email]);

    if (result.rows.length === 0) {
      return NextResponse.json({ id: null });
    }

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error checking student:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
