'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ProfileTemplate } from '@/components/ProfileTemplate';
import { DashboardNav } from '@/components/common/DashboardNav';
import {
  DashboardHeader,
  DashboardCard,
  DashboardGrid,
  DashboardSection,
} from '@/components/common/DashboardComponents';
import Link from 'next/link';

interface StudentProfile {
  fullName: string;
  nationality: string;
  hostCountry: string;
  hostInstitution: string;
  fieldOfStudy: string;
  bio: string;
  enrollmentDate?: string;
  expectedGraduation?: string;
  portfolioUrl?: string;
  profilePhotoUrl?: string;
  profileDisplayTemplate?: string;
  skills: Array<{ skill_name?: string; skillName?: string; proficiency_level?: string; proficiencyLevel?: string }>;
  education?: Array<{ institution_name: string; degree_type: string; field_of_study: string }>;
  certifications?: Array<{ certification_name: string; issuing_organization: string }>;
  languages?: Array<{ language: string; proficiency_level: string }>;
}

export default function StudentDashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [employers, setEmployers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch student profile
    const fetchProfile = async () => {
      if (authLoading) return;
      
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/students/profile-complete', {
          credentials: 'include',
        });
        
        if (response.status === 401) {
          setError('You are not signed in. Please log in again.');
          return;
        }
        if (!response.ok) {
          throw new Error(`Failed to fetch profile: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Profile data:', data);
        setProfile(data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        setError('Failed to load profile. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };
    
    if (!authLoading) {
      fetchProfile();
    }
  }, [authLoading]);

  // Fetch employers
  useEffect(() => {
    const fetchEmployers = async () => {
      try {
        const response = await fetch('/api/employers');
        if (response.ok) {
          const data = await response.json();
          setEmployers(data);
        }
      } catch (error) {
        console.error('Failed to fetch employers:', error);
      }
    };

    fetchEmployers();
  }, []);

  const handleSave = async () => {
    if (!profile) return;
    
    try {
      setError(null);
      
      const response = await fetch('/api/students/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      
      if (!response.ok) {
        throw new Error('Failed to save profile');
      }
    } catch (error) {
      console.error('Failed to save profile:', error);
      setError('Failed to save changes. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNav />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <DashboardHeader
          title="Your Profile"
          subtitle="Manage your information and skills"
        />


        {/* Error Message */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 font-semibold">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your profile...</p>
          </div>
        ) : !profile ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600">No profile found. Please contact support.</p>
          </div>
        ) : (
          // View Mode
          <div className="space-y-6">
            {/* School-Provided Information */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow p-6 border-l-4 border-blue-600">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Your Enrollment Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Full Name</p>
                  <p className="text-lg font-semibold text-gray-900">{profile.full_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Host Institution</p>
                  <p className="text-lg font-semibold text-gray-900">{profile.host_institution}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Host Country</p>
                  <p className="text-lg font-semibold text-gray-900">{profile.host_country}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Field of Study</p>
                  <p className="text-lg font-semibold text-gray-900">{profile.field_of_study}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Enrollment Date</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {profile.enrollment_date ? new Date(profile.enrollment_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Expected Graduation</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {profile.expected_graduation ? new Date(profile.expected_graduation).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Nationality</p>
                  <p className="text-lg font-semibold text-gray-900">{profile.nationality}</p>
                </div>
              </div>
            </div>
            {/* Profile Template Display */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Manage Your Profile</h2>
                <Link
                  href="/student/edit-profile"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Edit Profile
                </Link>
              </div>
              
              {profile && (
                <ProfileTemplate 
                  profile={{
                    fullName: profile.full_name,
                    nationality: profile.nationality,
                    hostCountry: profile.host_country,
                    hostInstitution: profile.host_institution,
                    fieldOfStudy: profile.field_of_study,
                    bio: profile.bio,
                    portfolioUrl: profile.portfolio_url,
                    skills: (profile.skills || []).map(s => ({
                      skill_name: s.skill_name || s.skillName || '',
                      proficiency_level: s.proficiency_level || s.proficiencyLevel || ''
                    })),
                    education: profile.education || [],
                    certifications: profile.certifications || [],
                    languages: profile.languages || []
                  }}
                  template={(profile.profile_display_template as 'professional' | 'creative' | 'minimal' | 'detailed') || 'professional'}
                />
              )}
            </div>

            {/* University Change Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Changing your institution requires approval from your current university.
              </p>
            </div>
          </div>
        )}

        <DashboardGrid>
          <DashboardCard
            title="Skills Added"
            value={profile?.skills?.length || 0}
            description="Skills and competencies documented"
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <DashboardCard
            title="Education Records"
            value={profile?.education?.length || 0}
            description="Educational history documented"
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C6.5 6.75 3.5 10.5 3.5 15.5s2.1 8.75 8.5 12.3m0-13c5.5-3.5 8.5-7.2 8.5-12.3S17.5 2.75 12 0z"
                />
              </svg>
            }
          />
          <DashboardCard
            title="Certifications"
            value={profile?.certifications?.length || 0}
            description="Professional certifications"
            icon={
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
        </DashboardGrid>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <DashboardSection title="Next Steps">
            <div className="space-y-3">
              <Link
                href="/student/edit-profile"
                className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <h3 className="font-semibold text-gray-900">
                  Update Your Profile
                </h3>
                <p className="text-sm text-gray-600">
                  Add contact info, skills, and experience
                </p>
              </Link>
            </div>
          </DashboardSection>

          <DashboardSection title="About GraduateGlobal">
            <div className="space-y-3 text-sm text-gray-600">
              <p>
                GraduateGlobal connects international students with employers in their home countries. Your profile helps employers discover your unique skills and background.
              </p>
              <p>
                Make sure to keep your contact information and social media links up to date so employers can reach you.
              </p>
            </div>
          </DashboardSection>
        </div>

        {/* Employers Section */}
        {employers.length > 0 && (
          <DashboardSection title="Featured Employers">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm text-gray-600">
                  Connect with international employers looking for talented students like you.
                </p>
              </div>
              <Link
                href="/student/employers"
                className="text-blue-600 hover:text-blue-800 font-semibold text-sm whitespace-nowrap ml-4"
              >
                View All Employers →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {employers.slice(0, 3).map((employer) => (
                <div
                  key={employer.id}
                  className="border border-gray-200 rounded-lg p-5 hover:border-blue-500 hover:shadow-md transition"
                >
                  <div className="mb-4">
                    <h3 className="font-bold text-gray-900 text-lg">
                      {employer.company_name}
                    </h3>
                    {employer.industry && (
                      <p className="text-sm text-blue-600 font-medium">
                        {employer.industry}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    {employer.headquarters && (
                      <p className="flex items-center gap-2">
                        📍 {employer.headquarters}
                      </p>
                    )}
                    {employer.company_size && (
                      <p className="flex items-center gap-2">
                        👥 {employer.company_size} employees
                      </p>
                    )}
                    {employer.active_jobs > 0 && (
                      <p className="flex items-center gap-2 text-green-600 font-medium">
                        💼 {employer.active_jobs} active job(s)
                      </p>
                    )}
                  </div>

                  {employer.website && (
                    <a
                      href={employer.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-blue-600 hover:text-blue-800 text-sm font-semibold"
                    >
                      Visit Website →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </DashboardSection>
        )}
      </div>
    </div>
  );
}
