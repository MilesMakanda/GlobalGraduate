import { NextResponse } from 'next/server';
import pool from '@/lib/db/client';

/**
 * GET /api/public/schools
 * Get all schools for public display (no auth required)
 */
export async function GET() {
  try {
    const schoolsResult = await pool.query(`
      SELECT id, name, country, website, logo_url, accreditation_number
      FROM schools
      ORDER BY name ASC
      LIMIT 100
    `);

    return NextResponse.json(schoolsResult.rows);
  } catch (error) {
    console.error('Error fetching schools:', error);
    return NextResponse.json(
      { error: 'Failed to fetch schools' },
      { status: 500 }
    );
  }
}
