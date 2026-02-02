import { auth } from '@/lib/auth/auth.provider';
import { query } from '@/lib/db/client';
import { NextResponse } from 'next/server';

/**
 * GET /api/conversations
 * Get all conversations for the authenticated user
 */
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const conversationsResult = await query(
      `SELECT c.id, c.subject, c.sender_id, c.recipient_id, c.created_at, c.updated_at,
              CASE 
                WHEN c.sender_id = $1 THEN u2.email
                ELSE u1.email
              END as other_user_email,
              CASE 
                WHEN c.sender_id = $1 THEN (
                  COALESCE(
                    (SELECT full_name FROM student_profiles WHERE user_id = c.recipient_id),
                    (SELECT name FROM school_users su JOIN schools s ON su.school_id = s.id WHERE su.user_id = c.recipient_id),
                    u2.email
                  )
                )
                ELSE (
                   COALESCE(
                    (SELECT full_name FROM student_profiles WHERE user_id = c.sender_id),
                     (SELECT name FROM school_users su JOIN schools s ON su.school_id = s.id WHERE su.user_id = c.sender_id),
                    u1.email
                  )
                )
              END as other_user_name,
              COUNT(CASE WHEN m.is_read = false AND m.recipient_id = $1 THEN 1 END) as unread_count,
              MAX(m.created_at) as last_message_at
       FROM conversations c
       LEFT JOIN messages m ON c.id = m.conversation_id
       LEFT JOIN users u1 ON c.sender_id = u1.id
       LEFT JOIN users u2 ON c.recipient_id = u2.id
       WHERE c.sender_id = $1 OR c.recipient_id = $1
       GROUP BY c.id, u1.email, u2.email
       ORDER BY c.updated_at DESC`,
      [session.user.id]
    );

    return NextResponse.json(conversationsResult.rows);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch conversations' },
      { status: 500 }
    );
  }
}
