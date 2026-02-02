import { query } from '@/lib/db/client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const result = await query(`
      SELECT 
        ep.id,
        ep.company_name,
        ep.industry,
        ep.company_size,
        ep.website,
        ep.headquarters,
        ep.logo_url,
        ep.description,
        COUNT(DISTINCT jp.id) as active_jobs
      FROM employer_profiles ep
      LEFT JOIN job_postings jp ON ep.id = jp.employer_id AND jp.status = 'active'
      GROUP BY ep.id, ep.company_name, ep.industry, ep.company_size, ep.website, ep.headquarters, ep.logo_url, ep.description
      ORDER BY ep.company_name ASC
    `);

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching employers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch employers' },
      { status: 500 }
    );
  }
}
