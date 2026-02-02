import { query } from '@/lib/db/client';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, code } = await request.json();

    if (!email || !code) {
      return NextResponse.json(
        { error: 'Email and verification code required' },
        { status: 400 }
      );
    }

    // Find user by email
    const userResult = await query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (userResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const userId = userResult.rows[0].id;

    // Check verification code
    const verificationResult = await query(
      `SELECT code, expires_at FROM email_verifications 
       WHERE user_id = $1 AND expires_at > NOW()`,
      [userId]
    );

    if (verificationResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Verification code expired or not found' },
        { status: 400 }
      );
    }

    const storedCode = verificationResult.rows[0].code;

    if (storedCode !== code) {
      return NextResponse.json(
        { error: 'Invalid verification code' },
        { status: 400 }
      );
    }

    // Mark user as verified
    await query(
      'UPDATE users SET is_verified = true WHERE id = $1',
      [userId]
    );

    // Delete verification code
    await query(
      'DELETE FROM email_verifications WHERE user_id = $1',
      [userId]
    );

    return NextResponse.json({
      message: 'Email verified successfully',
    });
  } catch (error) {
    console.error('Email verification error:', error);
    return NextResponse.json(
      { error: 'Email verification failed' },
      { status: 500 }
    );
  }
}
