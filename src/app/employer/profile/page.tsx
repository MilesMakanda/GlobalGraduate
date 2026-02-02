'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { DashboardNav } from '@/components/common/DashboardNav';
import Link from 'next/link';

interface EmployerProfile {
  id: string;
  company_name: string;
  industry: string;
  company_size: string;
  website: string;
  logo_url?: string;
  headquarters: string;
}

export default function EmployerProfilePage() {
  const { user, isLoading: authLoading } = useAuth();
  const [profile, setProfile] = useState<EmployerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (authLoading) return;

      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/employer/profile', {
          credentials: 'include',
        });

        if (response.status === 401) {
          setError('You are not signed in. Please log in again.');
          return;
        }

        if (response.status === 404) {
          // Profile doesn't exist yet, which is fine
          setProfile(null);
          return;
        }

        if (!response.ok) {
          throw new Error(`Failed to fetch profile: ${response.status}`);
        }

        const data = await response.json();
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

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNav />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your company profile...</p>
          </div>
        ) : !profile ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4">🏢</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Company Profile Yet</h2>
            <p className="text-gray-600 mb-6">
              This is your first time logging in. Please set up your company profile to get started.
            </p>
            <Link
              href="/employer/profile/edit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold inline-block"
            >
              Create Company Profile
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header with Edit Button */}
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Company Profile</h1>
                <p className="text-gray-600">Manage your company information</p>
              </div>
              <Link
                href="/employer/profile/edit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Edit Profile
              </Link>
            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow p-8">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Logo */}
                <div className="md:col-span-1 flex justify-center">
                  {profile.logo_url ? (
                    <img
                      src={profile.logo_url}
                      alt={profile.company_name}
                      className="h-48 w-48 object-contain rounded-lg border border-gray-200"
                    />
                  ) : (
                    <div className="h-48 w-48 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                      <span className="text-4xl">🏢</span>
                    </div>
                  )}
                </div>

                {/* Company Details */}
                <div className="md:col-span-2 space-y-6">
                  {/* Company Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Company Name
                    </label>
                    <p className="text-2xl font-bold text-gray-900">{profile.company_name}</p>
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Industry
                    </label>
                    <p className="text-lg text-gray-900">{profile.industry}</p>
                  </div>

                  {/* Company Size */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Company Size
                    </label>
                    <p className="text-lg text-gray-900">{profile.company_size}</p>
                  </div>

                  {/* Headquarters */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Headquarters
                    </label>
                    <p className="text-lg text-gray-900">{profile.headquarters}</p>
                  </div>

                  {/* Website */}
                  {profile.website && (
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Website
                      </label>
                      <a
                        href={profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        {profile.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 font-semibold">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
