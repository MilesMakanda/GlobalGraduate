import { auth } from '@/lib/auth/auth.provider';
import { query } from '@/lib/db/client';
import { NextResponse } from 'next/server';

/**
 * POST /api/messages
 * Send a message to a student
 */
export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { recipientId, content, subject } = await request.json();

    if (!recipientId || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get or create conversation
    let conversationResult = await query(
      `SELECT id FROM conversations 
       WHERE (sender_id = $1 AND recipient_id = $2) 
          OR (sender_id = $2 AND recipient_id = $1)`,
      [session.user.id, recipientId]
    );

    let conversationId: string;

    if (conversationResult.rows.length === 0) {
      // Create new conversation
      const newConversation = await query(
        `INSERT INTO conversations (recipient_id, sender_id, subject)
         VALUES ($1, $2, $3)
         RETURNING id`,
        [recipientId, session.user.id, subject || 'Message']
      );
      conversationId = newConversation.rows[0].id;
    } else {
      conversationId = conversationResult.rows[0].id;
    }

    // Insert message
    const messageResult = await query(
      `INSERT INTO messages (conversation_id, sender_id, recipient_id, content)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at`,
      [conversationId, session.user.id, recipientId, content]
    );

    // Update conversation timestamp
    await query(
      `UPDATE conversations SET updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [conversationId]
    );

    return NextResponse.json({
      id: messageResult.rows[0].id,
      conversationId,
      created_at: messageResult.rows[0].created_at,
    });
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/messages?conversationId=...
 * Get messages from a conversation
 */
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get('conversationId');

    if (!conversationId) {
      return NextResponse.json(
        { error: 'Missing conversationId' },
        { status: 400 }
      );
    }

    // Get messages
    const messagesResult = await query(
      `SELECT m.id, m.sender_id, m.recipient_id, m.content, m.is_read, m.created_at,
              u.email as sender_email
       FROM messages m
       JOIN users u ON m.sender_id = u.id
       WHERE m.conversation_id = $1
       ORDER BY m.created_at ASC`,
      [conversationId]
    );

    // Mark messages as read
    await query(
      `UPDATE messages 
       SET is_read = true, read_at = CURRENT_TIMESTAMP 
       WHERE conversation_id = $1 AND recipient_id = $2 AND is_read = false`,
      [conversationId, session.user.id]
    );

    return NextResponse.json(messagesResult.rows);
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}
