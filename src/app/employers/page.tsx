'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Employer {
  id: string;
  company_name: string;
  industry: string;
  company_size: string;
  website: string;
  headquarters: string;
  logo_url?: string;
  description?: string;
  active_jobs: number;
}

const INDUSTRIES = [
  'All',
  'Technology',
  'Finance',
  'Consulting',
  'Energy',
  'Healthcare',
  'Manufacturing',
  'Retail',
  'Education',
];

export default function EmployersPage() {
  const [employers, setEmployers] = useState<Employer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchEmployers();
  }, []);

  const fetchEmployers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/employers');
      if (!response.ok) throw new Error('Failed to fetch employers');
      const data = await response.json();
      setEmployers(data);
      setError(null);
    } catch (err) {
      setError('Failed to load employers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredEmployers = employers.filter((employer) => {
    const matchesIndustry = selectedIndustry === 'All' || employer.industry === selectedIndustry;
    const matchesSearch =
      employer.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employer.industry?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employer.headquarters?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesIndustry && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-blue-400 transition">
            GraduateGlobal
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/" className="hover:text-blue-400 transition font-medium">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-400 transition font-medium">
              About
            </Link>
            <span className="text-blue-200 text-sm">{filteredEmployers.length} employers</span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Discover International Employers
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Browse companies hiring international talent from around the world.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="space-y-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search by Company or Location
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g., TechCorp, Technology, USA..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Industry Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry
              </label>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((industry) => (
                  <button
                    key={industry}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      selectedIndustry === industry
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {industry}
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
            <p className="mt-4 text-gray-600">Loading employers...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-8">
            {error}
          </div>
        )}

        {/* Employers Grid */}
        {!loading && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {filteredEmployers.length === employers.length
                ? `All Employers (${filteredEmployers.length})`
                : `Showing ${filteredEmployers.length} of ${employers.length} Employers`}
            </h2>

            {filteredEmployers.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🏢</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No employers found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters to see more results</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedIndustry('All');
                  }}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmployers.map((employer) => (
                  <div
                    key={employer.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1 overflow-hidden border border-gray-100"
                  >
                    {/* Card Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-5">
                      <h3 className="text-xl font-bold text-white mb-1">{employer.company_name}</h3>
                      <p className="text-blue-100 text-sm font-medium">{employer.industry}</p>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <span className="text-lg">📍</span>
                          <span className="text-sm">{employer.headquarters}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <span className="text-lg">👥</span>
                          <span className="text-sm">{employer.company_size} employees</span>
                        </div>
                        {employer.active_jobs > 0 && (
                          <div className="flex items-center gap-2 text-green-600 font-medium">
                            <span className="text-lg">💼</span>
                            <span className="text-sm">{employer.active_jobs} active job(s)</span>
                          </div>
                        )}
                      </div>

                      {/* Website Link */}
                      {employer.website && (
                        <a
                          href={employer.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-blue-600 hover:text-blue-800 font-semibold text-sm mb-4"
                        >
                          Visit Website →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
