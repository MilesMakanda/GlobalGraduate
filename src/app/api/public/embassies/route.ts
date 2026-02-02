import { NextResponse } from 'next/server';
import pool from '@/lib/db/client';

/**
 * GET /api/public/embassies
 * Get all embassies for public display (no auth required)
 */
export async function GET() {
  try {
    const embassiesResult = await pool.query(`
      SELECT id, embassy_name, represented_country, host_country, location, contact_info
      FROM embassies
      ORDER BY represented_country ASC
      LIMIT 100
    `);

    return NextResponse.json(embassiesResult.rows);
  } catch (error) {
    console.error('Error fetching embassies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch embassies' },
      { status: 500 }
    );
  }
}
