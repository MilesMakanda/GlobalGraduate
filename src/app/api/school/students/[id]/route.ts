import { auth } from '@/lib/auth/auth.provider';
import { default as pool } from '@/lib/db/client';
import { NextResponse } from 'next/server';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id: enrollmentId } = await params;
    let { degree_type, enrollment_status, graduation_date } = await req.json();

    console.log('[API] PUT /api/school/students updating enrollment:', enrollmentId);
    console.log('[API] Update data:', { degree_type, enrollment_status, graduation_date });

    // Convert empty string to null for graduation_date
    if (graduation_date === '' || graduation_date === null) {
      graduation_date = null;
    }

    // Verify user's school owns this enrollment
    const ownershipCheck = await pool.query(`
      SELECT se.id FROM school_enrollments se
      INNER JOIN school_users su ON se.school_id = su.school_id
      WHERE se.id = $1 AND su.user_id = $2
    `, [enrollmentId, session.user.id]);

    if (ownershipCheck.rows.length === 0) {
      console.log('[API] User not authorized for this enrollment');
      return NextResponse.json({ error: 'Not authorized to update this enrollment' }, { status: 403 });
    }

    // Build dynamic update query based on provided fields
    const updates: string[] = ['updated_at = NOW()'];
    const values: any[] = [];
    let paramCount = 1;

    if (degree_type) {
      updates.push(`degree_type = $${paramCount}`);
      values.push(degree_type);
      paramCount++;
    }

    if (enrollment_status) {
      updates.push(`enrollment_status = $${paramCount}`);
      values.push(enrollment_status);
      paramCount++;
    }

    // Handle graduation_date specially - can be null
    updates.push(`graduation_date = $${paramCount}`);
    values.push(graduation_date);
    paramCount++;

    values.push(enrollmentId);

    // Update enrollment
    const updateResult = await pool.query(`
      UPDATE school_enrollments
      SET ${updates.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `, values);

    console.log('[API] Update result:', updateResult.rows.length);

    if (updateResult.rows.length === 0) {
      return NextResponse.json({ error: 'Enrollment not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: updateResult.rows[0],
    });
  } catch (error) {
    console.error('Error updating student enrollment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id: enrollmentId } = await params;

    // Verify user's school owns this enrollment
    const ownershipCheck = await pool.query(`
      SELECT se.id FROM school_enrollments se
      INNER JOIN school_users su ON se.school_id = su.school_id
      WHERE se.id = $1 AND su.user_id = $2
    `, [enrollmentId, session.user.id]);

    if (ownershipCheck.rows.length === 0) {
      return NextResponse.json({ error: 'Not authorized to delete this enrollment' }, { status: 403 });
    }

    // Delete enrollment
    await pool.query(`
      DELETE FROM school_enrollments
      WHERE id = $1
    `, [enrollmentId]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting student enrollment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
