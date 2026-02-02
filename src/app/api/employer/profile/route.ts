import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth.provider';
import { query, queryOne } from '@/lib/db/client';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    if (session.user.role !== 'employer') {
      return NextResponse.json(
        { error: 'Unauthorized - requires employer role' },
        { status: 403 }
      );
    }

    const userId = session.user.id;

    const result = await queryOne(
      'SELECT * FROM employer_profiles WHERE user_id = $1',
      [userId]
    );

    if (!result) {
      return NextResponse.json(
        { error: 'Profile not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('Error fetching employer profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth();

    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    if (session.user.role !== 'employer') {
      return NextResponse.json(
        { error: 'Unauthorized - requires employer role' },
        { status: 403 }
      );
    }

    const userId = session.user.id;
    const body = await request.json();
    const { company_name, industry, company_size, website, logo_url, headquarters } = body;

    // Check if profile exists
    const existingResult = await queryOne(
      'SELECT id FROM employer_profiles WHERE user_id = $1',
      [userId]
    );

    let result;
    if (existingResult) {
      // Update existing profile
      result = await queryOne(
        `UPDATE employer_profiles 
         SET company_name = $1, industry = $2, company_size = $3, website = $4, logo_url = $5, headquarters = $6, updated_at = NOW()
         WHERE user_id = $7
         RETURNING *`,
        [company_name, industry, company_size, website, logo_url, headquarters, userId]
      );
    } else {
      // Create new profile
      result = await queryOne(
        `INSERT INTO employer_profiles (user_id, company_name, industry, company_size, website, logo_url, headquarters)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [userId, company_name, industry, company_size, website, logo_url, headquarters]
      );
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('Error updating employer profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
