import { auth } from '@/lib/auth/auth.provider';
import { default as pool } from '@/lib/db/client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('[API] GET /api/school/info called');
    
    const session = await auth();
    console.log('[API] Session user:', session?.user?.id);
    
    if (!session || !session.user?.id) {
      console.log('[API] No session found');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get school info for the authenticated user
    const schoolResult = await pool.query(`
      SELECT s.id, s.name, s.country, s.accreditation_number, s.website
      FROM schools s
      INNER JOIN school_users su ON s.id = su.school_id
      WHERE su.user_id = $1
      LIMIT 1
    `, [session.user.id]);

    console.log('[API] School found:', schoolResult.rows.length);

    if (schoolResult.rows.length === 0) {
      console.log('[API] No school found for user');
      return NextResponse.json({ error: 'No school found for this user' }, { status: 404 });
    }

    console.log('[API] Returning school:', schoolResult.rows[0].name);
    return NextResponse.json(schoolResult.rows[0]);
  } catch (error) {
    console.error('[API] Error fetching school info:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
