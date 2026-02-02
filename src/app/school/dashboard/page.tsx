'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Student {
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
  website: string;
}

export default function SchoolDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [school, setSchool] = useState<SchoolInfo | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

    const fetchData = async () => {
      try {
        const [schoolRes, studentsRes] = await Promise.all([
          fetch('/api/school/info'),
          fetch('/api/school/students'),
        ]);

        if (!schoolRes.ok) throw new Error('Failed to fetch school info');
        if (!studentsRes.ok) throw new Error('Failed to fetch students');

        const schoolData = await schoolRes.json();
        const studentsData = await studentsRes.json();

        setSchool(schoolData);
        setStudents(studentsData || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [status, session, router]);

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!school) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">School Not Found</h1>
          <p className="text-gray-600">Unable to load your school information.</p>
        </div>
      </div>
    );
  }

  const totalStudents = students.length;
  const currentStudents = students.filter((s) => s.enrollment_status === 'current').length;
  const alumni = students.filter((s) => s.enrollment_status === 'alumni').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{school.name}</h1>
            <p className="text-lg text-gray-600 mb-1">{school.country}</p>
            <p className="text-sm text-gray-500">Accreditation: {school.accreditation_number}</p>
          </div>
          <button
            onClick={() => router.push('/api/auth/signout')}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded"
          >
            Sign Out
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 font-semibold text-sm mb-2">Total Students</h3>
            <p className="text-4xl font-bold text-blue-600">{totalStudents}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 font-semibold text-sm mb-2">Current Students</h3>
            <p className="text-4xl font-bold text-green-600">{currentStudents}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 font-semibold text-sm mb-2">Alumni</h3>
            <p className="text-4xl font-bold text-purple-600">{alumni}</p>
          </div>
        </div>

        {/* Add Student Button */}
        <div className="mb-10">
          <Link href="/school/add-student">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition">
              + Add New Student
            </button>
          </Link>
        </div>

        {/* Students Grid */}
        {students.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Students Yet</h3>
            <p className="text-gray-600 mb-6">Start by adding your first student to the platform.</p>
            <Link href="/school/add-student">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded">
                Add First Student
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {students.map((student) => (
              <div
                key={student.enrollment_id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden group"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                  <h3 className="text-xl font-bold text-white">{student.full_name}</h3>
                  <p className="text-blue-100 text-sm mt-1">{student.field_of_study}</p>
                </div>

                {/* Card Body */}
                <div className="px-6 py-4">
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-xs text-gray-600 uppercase font-semibold">Degree Type</p>
                      <p className="text-gray-900">{student.degree_type}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase font-semibold">Nationality</p>
                      <p className="text-gray-900">{student.nationality}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase font-semibold">Status</p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          student.enrollment_status === 'current'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {student.enrollment_status === 'current' ? 'Current' : 'Alumni'}
                      </span>
                    </div>
                    {student.graduation_date && (
                      <div>
                        <p className="text-xs text-gray-600 uppercase font-semibold">Graduation Date</p>
                        <p className="text-gray-900">
                          {new Date(student.graduation_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                          })}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-gray-600 uppercase font-semibold">Email</p>
                      <p className="text-gray-900 break-all text-sm">{student.email}</p>
                    </div>
                  </div>
                </div>

                {/* Edit/Delete Buttons - Visible on Hover */}
                <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link href={`/school/edit-student/${student.enrollment_id}`}>
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-3 rounded transition">
                      Edit
                    </button>
                  </Link>
                  <button
                    onClick={async () => {
                      if (confirm(`Are you sure you want to remove ${student.full_name} from this school?`)) {
                        try {
                          const res = await fetch(`/api/school/students/${student.enrollment_id}`, {
                            method: 'DELETE',
                          });
                          if (res.ok) {
                            setStudents(students.filter(s => s.enrollment_id !== student.enrollment_id));
                          } else {
                            alert('Failed to delete student enrollment');
                          }
                        } catch (err) {
                          alert('Error deleting student enrollment');
                        }
                      }
                    }}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-3 rounded transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

