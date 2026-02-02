'use client';

import { useState, useEffect } from 'react';
import { StudentCard } from '@/components/StudentCard';
import Link from 'next/link';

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

export default function StudentsPage() {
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
      const response = await fetch('/api/students');
      if (!response.ok) throw new Error('Failed to fetch students');
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // Filter students based on category and search
  const filteredStudents = students.filter((student) => {
    const categoryMatch = selectedCategory === 'All' || student.category === selectedCategory;
    const searchMatch =
      student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.fieldOfStudy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.hostInstitution.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.skills.some((s) =>
        s.skillName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return categoryMatch && searchMatch;
  });

  // Count students by category
  const categoryStats = CATEGORIES.reduce((acc, cat) => {
    if (cat === 'All') {
      acc[cat] = students.length;
    } else {
      acc[cat] = students.filter((s) => s.category === cat).length;
    }
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Our Students</h1>
              <p className="text-blue-100 text-lg">Discover talented students from around the world</p>
            </div>
            <Link
              href="/"
              className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded font-medium transition"
            >
              Back Home
            </Link>
          </div>
          <p className="text-blue-100 text-sm">
            {filteredStudents.length} of {students.length} students
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by name, field of study, skills, or institution..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition text-sm ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {cat}
                <span className="ml-1 text-xs">({categoryStats[cat]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading students...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-700 font-medium">Error: {error}</p>
            <button
              onClick={fetchStudents}
              className="mt-2 text-red-600 hover:text-red-800 font-medium text-sm"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Students Grid */}
        {!loading && !error && (
          <>
            {filteredStudents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStudents.map((student) => (
                  <StudentCard key={student.id} student={student} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Students Found</h3>
                <p className="text-gray-600">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-4 bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded font-medium transition"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}

        {/* Stats Footer */}
        {!loading && !error && (
          <div className="mt-12 border-t pt-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{students.length}</div>
                <p className="text-gray-600 text-sm">Total Students</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">{new Set(students.map(s => s.category)).size}</div>
                <p className="text-gray-600 text-sm">Categories</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{new Set(students.flatMap(s => s.skills.map(sk => sk.skillName))).size}</div>
                <p className="text-gray-600 text-sm">Unique Skills</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{new Set(students.map(s => s.hostCountry)).size}</div>
                <p className="text-gray-600 text-sm">Countries</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
