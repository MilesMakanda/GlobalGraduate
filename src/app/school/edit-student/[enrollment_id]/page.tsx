'use client';

import { useSession } from 'next-auth/react';
import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface StudentData {
  enrollment_id: string;
  student_id: string;
  full_name: string;
  field_of_study: string;
  nationality: string;
  degree_type: string;
  enrollment_status: 'current' | 'alumni';
  enrollment_date: string;
  graduation_date: string | null;
  email: string;
}

interface SchoolInfo {
  id: string;
  name: string;
  country: string;
  accreditation_number: string;
}

export default function EditStudentPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const enrollmentId = params.enrollment_id as string;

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
    enrollmentDate: '',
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

    fetchData();
  }, [session, status, router]);

  const fetchData = async () => {
    try {
      // Fetch school info
      const schoolRes = await fetch('/api/school/info');
      if (schoolRes.ok) {
        const schoolData = await schoolRes.json();
        setSchool(schoolData);
      }

      // Fetch student enrollment data
      const studentRes = await fetch(`/api/school/students?enrollment_id=${enrollmentId}`);
      if (studentRes.ok) {
        const studentsData = await studentRes.json();
        if (studentsData.length > 0) {
          const student = studentsData[0];
          setFormData({
            fullName: student.full_name,
            email: student.email,
            nationality: student.nationality,
            degreeType: student.degree_type,
            fieldOfStudy: student.field_of_study,
            enrollmentStatus: student.enrollment_status,
            enrollmentDate: student.enrollment_date?.split('T')[0] || '',
            graduationDate: student.graduation_date?.split('T')[0] || '',
          });
        }
      }
    } catch (err) {
      setError('Failed to load information');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Call API to update enrollment
      const response = await fetch(`/api/school/students/${enrollmentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          degree_type: formData.degreeType,
          enrollment_status: formData.enrollmentStatus,
          graduation_date: formData.graduationDate || null,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || error.error || 'Failed to update student');
      }

      setSuccess(true);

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
          <h1 className="text-2xl font-bold text-gray-900">Edit Student</h1>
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
              <p className="text-sm text-gray-600">Editing student at:</p>
              <h2 className="text-xl font-semibold text-gray-900">{school.name}</h2>
              <p className="text-sm text-gray-600 mt-1">{school.country}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700 font-medium">✓ Changes saved successfully! Redirecting...</p>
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
                {/* Full Name - Read Only */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />
                  <p className="text-xs text-gray-600 mt-1">Cannot be changed</p>
                </div>

                {/* Email - Read Only */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />
                  <p className="text-xs text-gray-600 mt-1">Cannot be changed</p>
                </div>

                {/* Nationality - Read Only */}
                <div>
                  <label htmlFor="nationality" className="block text-sm font-medium text-gray-700 mb-2">
                    Nationality
                  </label>
                  <input
                    type="text"
                    id="nationality"
                    value={formData.nationality}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />
                  <p className="text-xs text-gray-600 mt-1">Cannot be changed</p>
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Academic Information</h3>
              <div className="space-y-4">
                {/* Field of Study - Read Only */}
                <div>
                  <label htmlFor="fieldOfStudy" className="block text-sm font-medium text-gray-700 mb-2">
                    Field of Study
                  </label>
                  <input
                    type="text"
                    id="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />
                  <p className="text-xs text-gray-600 mt-1">Cannot be changed</p>
                </div>

                {/* Degree Type - Editable */}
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
                {/* Enrollment Status - Editable */}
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

                {/* Enrollment Date - Read Only */}
                <div>
                  <label htmlFor="enrollmentDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Enrollment Date
                  </label>
                  <input
                    type="date"
                    id="enrollmentDate"
                    value={formData.enrollmentDate}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />
                  <p className="text-xs text-gray-600 mt-1">Cannot be changed</p>
                </div>

                {/* Graduation Date - Editable */}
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

            {/* Info Box */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-gray-900 mb-2">Editable Fields:</p>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Degree Type</li>
                <li>Enrollment Status</li>
                <li>Graduation Date</li>
              </ul>
            </div>

            {/* Form Actions */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Saving Changes...' : 'Save Changes'}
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
