import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth.provider';
import { query, queryOne } from '@/lib/db/client';
import { UserRole } from '@/types';

// GET /api/students/profile - Fetch logged-in student's profile
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    console.log('=== GET /api/students/profile ===');
    console.log('Session exists:', !!session);
    console.log('Session user:', session?.user ? { id: session.user.id, email: session.user.email, role: session.user.role } : null);
    
    if (!session || !session.user) {
      console.log('No session or user found');
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    console.log('User role:', session.user.role);
    console.log('Role type:', typeof session.user.role);
    
      const isStudent = session.user.role === 'student';
    console.log('Is student check:', isStudent);
    
    if (!isStudent) {
      console.log('User is not a student, role is:', session.user.role);
      return NextResponse.json(
        { error: 'Unauthorized - requires student role' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    console.log('Fetching profile for user:', userId);

    // Fetch student profile
    const profileResult = await queryOne(
      `SELECT 
        sp.id,
        sp.full_name,
        sp.nationality,
        sp.host_country,
        sp.host_institution,
        sp.field_of_study,
        sp.bio,
        sp.enrollment_date,
        sp.expected_graduation,
        sp.profile_display_template
      FROM student_profiles sp
      WHERE sp.user_id = $1`,
      [userId]
    );

    console.log('Profile query result:', profileResult ? 'Found' : 'Not found');

    if (!profileResult) {
      return NextResponse.json(
        { error: 'Profile not found' },
        { status: 404 }
      );
    }

    // Fetch student skills
    const skillsResult = await query(
      `SELECT 
        skill_name,
        proficiency_level
      FROM student_skills
      WHERE student_id = $1
      ORDER BY skill_name`,
      [profileResult.id]
    );

    console.log('Skills found:', skillsResult.rows.length);

    const profile = {
      fullName: profileResult.full_name,
      nationality: profileResult.nationality,
      hostCountry: profileResult.host_country,
      hostInstitution: profileResult.host_institution,
      fieldOfStudy: profileResult.field_of_study,
      bio: profileResult.bio,
      enrollmentDate: profileResult.enrollment_date,
      expectedGraduation: profileResult.expected_graduation,
      profileDisplayTemplate: profileResult.profile_display_template,
      skills: skillsResult.rows.map((skill: any) => ({
        skillName: skill.skill_name,
        proficiencyLevel: skill.proficiency_level,
      })),
    };

    console.log('Returning profile for:', profile.fullName);

    return NextResponse.json(profile);
  } catch (error) {
    console.error('Error fetching student profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch profile', details: String(error) },
      { status: 500 }
    );
  }
}

// PUT /api/students/profile - Update logged-in student's profile
export async function PUT(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session || session.user.role !== 'student') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const body = await request.json();

    // Validate required fields
    if (!body.fullName || !body.nationality || !body.fieldOfStudy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get student profile ID
    const profileResult = await queryOne(
      'SELECT id FROM student_profiles WHERE user_id = $1',
      [userId]
    );

    if (!profileResult) {
      return NextResponse.json(
        { error: 'Profile not found' },
        { status: 404 }
      );
    }

    // Update student profile (excluding host_country and host_institution for now)
    await query(
      `UPDATE student_profiles 
       SET full_name = $1,
           nationality = $2,
           field_of_study = $3,
           bio = $4,
           updated_at = NOW()
       WHERE id = $5`,
      [
        body.fullName,
        body.nationality,
        body.fieldOfStudy,
        body.bio || '',
        profileResult.id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully',
    });
  } catch (error) {
    console.error('Error updating student profile:', error);
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
