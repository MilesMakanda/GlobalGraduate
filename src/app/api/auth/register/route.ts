import { query } from '@/lib/db/client';
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

// Configure your email service here
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  try {
    const { email, password, organizationName, role } = await request.json();

    // Validate inputs
    if (!email || !password || !organizationName || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate verification code (6 digits)
    const verificationCode = crypto.randomInt(100000, 999999).toString();
    const codeExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Create user with pending status
    const userResult = await query(
      `INSERT INTO users (email, password_hash, role, is_verified, created_at)
       VALUES ($1, $2, $3, false, NOW())
       RETURNING id, email`,
      [email, hashedPassword, role]
    );

    const userId = userResult.rows[0].id;

    // Store verification code
    await query(
      `INSERT INTO email_verifications (user_id, code, expires_at)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id) DO UPDATE SET code = $2, expires_at = $3`,
      [userId, verificationCode, codeExpiry]
    );

    // Store organization details based on role
    if (role === 'school_admin') {
      await query(
        `INSERT INTO school_details (user_id, school_name)
         VALUES ($1, $2)
         ON CONFLICT (user_id) DO UPDATE SET school_name = $2`,
        [userId, organizationName]
      );
    } else if (role === 'employer') {
      await query(
        `INSERT INTO employer_details (user_id, company_name)
         VALUES ($1, $2)
         ON CONFLICT (user_id) DO UPDATE SET company_name = $2`,
        [userId, organizationName]
      );
    } else if (role === 'embassy_official') {
      await query(
        `INSERT INTO embassy_details (user_id, embassy_name)
         VALUES ($1, $2)
         ON CONFLICT (user_id) DO UPDATE SET embassy_name = $2`,
        [userId, organizationName]
      );
    }

    // Send verification email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to: email,
        subject: 'GraduateGlobal - Email Verification',
        html: `
          <h2>Verify Your Email Address</h2>
          <p>Thank you for registering with GraduateGlobal!</p>
          <p>Your verification code is:</p>
          <h1 style="font-size: 32px; letter-spacing: 5px; color: #2563eb;">${verificationCode}</h1>
          <p>This code will expire in 24 hours.</p>
          <p>If you didn't create this account, please ignore this email.</p>
        `,
      });
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError);
      // Continue even if email fails - user can try again
    }

    return NextResponse.json({
      message: 'Registration successful. Check your email for verification code.',
      userId,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
}
