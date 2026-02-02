'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface SchoolInfo {
  id: string;
  name: string;
  country: string;
  accreditation_number: string;
}

export default function AddStudentPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [school, setSchool] = useState<SchoolInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    nationality: '',
    degreeType: '',
    fieldOfStudy: '',
    enrollmentStatus: 'current' as 'current' | 'alumni',
    enrollmentDate: new Date().toISOString().split('T')[0],
    graduationDate: '',
  });

  useEffect(() => {
    if (status === 'loading') return;
    
    if (!session?.user) {
      router.push('/auth/login');
      return;
    }

    if (session.user.role !== 'school_admin') {
      router.push('/unauthorized');
      return;
    }

    fetchSchool();
  }, [session, status, router]);

  const fetchSchool = async () => {
    try {
      const response = await fetch('/api/school/info');
      if (response.ok) {
        const data = await response.json();
        setSchool(data);
      }
    } catch (err) {
      setError('Failed to load school information');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Validate form
      if (!formData.fullName.trim() || !formData.email.trim()) {
        throw new Error('Name and email are required');
      }

      if (!school) {
        throw new Error('School information not available');
      }

      // Call API to create student and enroll them
      const response = await fetch('/api/school/students/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          nationality: formData.nationality,
          degreeType: formData.degreeType,
          fieldOfStudy: formData.fieldOfStudy,
          enrollmentStatus: formData.enrollmentStatus,
          enrollmentDate: formData.enrollmentDate,
          graduationDate: formData.graduationDate || null,
          schoolId: school.id,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to add student');
      }

      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        nationality: '',
        degreeType: '',
        fieldOfStudy: '',
        enrollmentStatus: 'current',
        enrollmentDate: new Date().toISOString().split('T')[0],
        graduationDate: '',
      });

      // Redirect after success
      setTimeout(() => {
        router.push('/school/dashboard');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Add New Student</h1>
          <Link
            href="/school/dashboard"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Back to Dashboard
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8">
          {school && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-gray-600">Adding student to:</p>
              <h2 className="text-xl font-semibold text-gray-900">{school.name}</h2>
              <p className="text-sm text-gray-600 mt-1">{school.country}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700 font-medium">✓ Student added successfully! Redirecting...</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-medium">Error: {error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                {/* Nationality */}
                <div>
                  <label htmlFor="nationality" className="block text-sm font-medium text-gray-700 mb-2">
                    Nationality
                  </label>
                  <input
                    type="text"
                    id="nationality"
                    value={formData.nationality}
                    onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="e.g., United States, Canada, Zimbabwe"
                  />
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Academic Information</h3>
              <div className="space-y-4">
                {/* Field of Study */}
                <div>
                  <label htmlFor="fieldOfStudy" className="block text-sm font-medium text-gray-700 mb-2">
                    Field of Study
                  </label>
                  <input
                    type="text"
                    id="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="e.g., Computer Science, Business Administration"
                  />
                </div>

                {/* Degree Type */}
                <div>
                  <label htmlFor="degreeType" className="block text-sm font-medium text-gray-700 mb-2">
                    Degree Type *
                  </label>
                  <select
                    id="degreeType"
                    value={formData.degreeType}
                    onChange={(e) => setFormData({ ...formData, degreeType: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  >
                    <option value="">Select degree type</option>
                    <option value="Bachelor of Science">Bachelor of Science</option>
                    <option value="Bachelor of Arts">Bachelor of Arts</option>
                    <option value="Master of Science">Master of Science</option>
                    <option value="Master of Business Administration">Master of Business Administration</option>
                    <option value="Doctor of Philosophy">Doctor of Philosophy</option>
                    <option value="Certificate">Certificate</option>
                    <option value="Diploma">Diploma</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Enrollment Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Enrollment Information</h3>
              <div className="space-y-4">
                {/* Enrollment Status */}
                <div>
                  <label htmlFor="enrollmentStatus" className="block text-sm font-medium text-gray-700 mb-2">
                    Enrollment Status *
                  </label>
                  <select
                    id="enrollmentStatus"
                    value={formData.enrollmentStatus}
                    onChange={(e) => setFormData({ ...formData, enrollmentStatus: e.target.value as 'current' | 'alumni' })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  >
                    <option value="current">Current Student</option>
                    <option value="alumni">Alumni</option>
                  </select>
                </div>

                {/* Enrollment Date */}
                <div>
                  <label htmlFor="enrollmentDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Enrollment Date *
                  </label>
                  <input
                    type="date"
                    id="enrollmentDate"
                    value={formData.enrollmentDate}
                    onChange={(e) => setFormData({ ...formData, enrollmentDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>

                {/* Graduation Date */}
                <div>
                  <label htmlFor="graduationDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Expected/Actual Graduation Date
                    {formData.enrollmentStatus === 'alumni' && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type="date"
                    id="graduationDate"
                    value={formData.graduationDate}
                    onChange={(e) => setFormData({ ...formData, graduationDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required={formData.enrollmentStatus === 'alumni'}
                  />
                  {formData.enrollmentStatus === 'alumni' && !formData.graduationDate && (
                    <p className="text-xs text-amber-600 mt-1">Required for alumni records</p>
                  )}
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Adding Student...' : 'Add Student'}
              </button>
              <Link
                href="/school/dashboard"
                className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition font-medium text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
