'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { StudentCard } from '@/components/StudentCard';
import { MessagingInbox } from '@/components/MessagingInbox';
import { DashboardNav } from '@/components/common/DashboardNav';

interface Student {
  id: string;
  email: string;
  profileId: string;
  fullName: string;
  nationality: string;
  hostCountry: string;
  hostInstitution: string;
  fieldOfStudy: string;
  bio: string;
  profilePhotoUrl?: string;
  portfolioUrl?: string;
  enrollmentDate: string;
  expectedGraduation: string;
  phoneNumber?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  instagramUrl?: string;
  skills: any[];
  category: string;
}

const CATEGORIES = [
  'All',
  'Technology',
  'Business & Economics',
  'Finance & Economics',
  'Engineering',
  'Natural Sciences',
  'Healthcare',
  'Law',
  'Arts & Design',
];

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/employers/students');
      if (!response.ok) throw new Error('Failed to fetch students');
      const data = await response.json();
      setStudents(data);
      setError(null);
    } catch (err) {
      setError('Failed to load student profiles');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchesCategory = selectedCategory === 'All' || student.category === selectedCategory;
    const matchesSearch =
      student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.fieldOfStudy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.nationality.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Dashboard</h3>
              {user?.id && <MessagingInbox currentUserId={user.id} />}
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Students</h1>
              <p className="text-gray-600">
                Discover talented international students. Click on any profile to view details and connect.
              </p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <div className="space-y-4">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search by Name or Field
                  </label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g., John, Data Science, Zimbabwe..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Field of Study
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                          selectedCategory === category
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Loading */}
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
                <p className="mt-4 text-gray-600">Loading student profiles...</p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-8">
                {error}
              </div>
            )}

            {/* Students Grid */}
            {!loading && (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {filteredStudents.length === students.length
                    ? `All Students (${filteredStudents.length})`
                    : `Showing ${filteredStudents.length} of ${students.length} Students`}
                </h2>

                {filteredStudents.length === 0 ? (
                  <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <div className="text-6xl mb-4">🎓</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No students found</h3>
                    <p className="text-gray-600 mb-4">Try adjusting your filters to see more profiles</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div 
                    className="gap-6"
                    style={{ 
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                      gridAutoRows: 'max-content',
                      gap: '1.5rem'
                    }}
                  >
                    {filteredStudents.map((student) => (
                      <StudentCard key={student.id} student={student} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

