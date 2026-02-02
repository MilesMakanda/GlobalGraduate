'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';
import { deduplicateSkills, getProficiencyColor } from '@/lib/utils/skills';

interface Student {
  id: string;
  fullName: string;
  nationality: string;
  hostCountry: string;
  hostInstitution: string;
  fieldOfStudy: string;
  bio: string;
  skills: Array<{
    skillName: string;
    proficiencyLevel: string;
  }>;
}

interface Filters {
  searchTerm: string;
  nationality: string;
  hostCountry: string;
  fieldOfStudy: string;
  language: string;
}

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, role, isLoading } = useAuth();
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterExpanded, setFilterExpanded] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    searchTerm: '',
    nationality: '',
    hostCountry: '',
    fieldOfStudy: '',
    language: '',
  });

  // Extract unique values for filter options
  const [nationalities, setNationalities] = useState<string[]>([]);
  const [hostCountries, setHostCountries] = useState<string[]>([]);
  const [fieldsOfStudy, setFieldsOfStudy] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && role) {
      // Redirect to appropriate dashboard
      switch (role) {
        case 'student':
          router.push('/student/dashboard');
          break;
        case 'school_admin':
          router.push('/school/dashboard');
          break;
        case 'embassy_official':
          router.push('/embassy/dashboard');
          break;
        case 'employer':
          router.push('/employer/dashboard');
          break;
        default:
          router.push('/auth/login');
      }
    }
  }, [isAuthenticated, role, isLoading, router]);

  useEffect(() => {
    // Fetch all students
    const fetchStudents = async () => {
      try {
        const response = await fetch('/api/students');
        const data = await response.json();
        
        setAllStudents(data);
        setFilteredStudents(data);
        
        // Extract unique values for filters
        const uniqueNationalities = [...new Set(data.map((s: Student) => s.nationality))].sort();
        const uniqueHostCountries = [...new Set(data.map((s: Student) => s.hostCountry))].sort();
        const uniqueFields = [...new Set(data.map((s: Student) => s.fieldOfStudy))].sort();
        
        // Extract languages from skills
        const allLanguages = new Set<string>();
        data.forEach((student: Student) => {
          student.skills?.forEach(skill => {
            if (skill?.skillName) {
              const skillNameLower = skill.skillName.toLowerCase();
              if (skillNameLower.includes('chinese') || 
                  skillNameLower.includes('mandarin') ||
                  skillNameLower.includes('english') ||
                  skillNameLower.includes('french') ||
                  skillNameLower.includes('spanish') ||
                  skillNameLower.includes('arabic')) {
                allLanguages.add(skill.skillName);
              }
            }
          });
        });
        
        setNationalities(uniqueNationalities as string[]);
        setHostCountries(uniqueHostCountries as string[]);
        setFieldsOfStudy(uniqueFields as string[]);
        setLanguages([...allLanguages].sort());
      } catch (error) {
        console.error('Failed to fetch students:', error);
      } finally {
        setLoading(false);
      }
    };

    if (!isLoading && !isAuthenticated) {
      fetchStudents();
    }
  }, [isLoading, isAuthenticated]);

  // Apply filters whenever filter values change
  useEffect(() => {
    let filtered = [...allStudents];

    // Search term filter (searches name, bio, field of study)
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(student =>
        student.fullName.toLowerCase().includes(term) ||
        student.bio?.toLowerCase().includes(term) ||
        student.fieldOfStudy.toLowerCase().includes(term)
      );
    }

    // Nationality filter
    if (filters.nationality) {
      filtered = filtered.filter(student => student.nationality === filters.nationality);
    }

    // Host country filter
    if (filters.hostCountry) {
      filtered = filtered.filter(student => student.hostCountry === filters.hostCountry);
    }

    // Field of study filter
    if (filters.fieldOfStudy) {
      filtered = filtered.filter(student => student.fieldOfStudy === filters.fieldOfStudy);
    }

    // Language filter
    if (filters.language) {
      filtered = filtered.filter(student =>
        student.skills?.some(skill => skill.skillName === filters.language)
      );
    }

    setFilteredStudents(filtered);
  }, [filters, allStudents]);

  const handleFilterChange = (filterName: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      nationality: '',
      hostCountry: '',
      fieldOfStudy: '',
      language: '',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">GraduateGlobal</h1>
          <div className="flex gap-6 items-center">
            <Link href="/about" className="hover:text-blue-400 transition font-medium">
              About
            </Link>
            <Link href="/partners" className="hover:text-blue-400 transition font-medium">
              Partners
            </Link>
            <span className="text-blue-200 text-sm">{filteredStudents.length} of {allStudents.length} students</span>
            <Link
              href="/auth/login"
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 px-6 py-2 rounded-lg transition font-semibold text-white"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section - Compact */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Discover International Talent
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Browse verified student profiles from top universities worldwide. Filter by country, field of study, language skills, and more.
          </p>
        </div>

        {/* Filter Section - Collapsible */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          {/* Filter Toggle Button */}
          <button
            onClick={() => setFilterExpanded(!filterExpanded)}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">🔍</span>
              <div className="text-left">
                <h3 className="text-lg font-bold text-gray-900">Filter Students</h3>
                {(filters.searchTerm || filters.nationality || filters.hostCountry || filters.fieldOfStudy || filters.language) && (
                  <p className="text-sm text-blue-600 font-medium">
                    {[filters.searchTerm, filters.nationality, filters.hostCountry, filters.fieldOfStudy, filters.language].filter(Boolean).length} active filter(s)
                  </p>
                )}
              </div>
            </div>
            <div className={`text-2xl transition-transform ${filterExpanded ? 'rotate-180' : ''}`}>
              ▼
            </div>
          </button>

          {/* Expanded Filter Content */}
          {filterExpanded && (
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-600">Refine your search below</p>
                {(filters.searchTerm || filters.nationality || filters.hostCountry || filters.fieldOfStudy || filters.language) && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search by Name or Keyword
                  </label>
                  <input
                    type="text"
                    value={filters.searchTerm}
                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                    placeholder="e.g., Engineering, John..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Nationality Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country of Origin
                  </label>
                  <select
                    value={filters.nationality}
                    onChange={(e) => handleFilterChange('nationality', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Countries</option>
                    {nationalities.map(nat => (
                      <option key={nat} value={nat}>{nat}</option>
                    ))}
                  </select>
                </div>

                {/* Host Country Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Studying In
                  </label>
                  <select
                    value={filters.hostCountry}
                    onChange={(e) => handleFilterChange('hostCountry', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Countries</option>
                    {hostCountries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                {/* Field of Study Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Field of Study
                  </label>
                  <select
                    value={filters.fieldOfStudy}
                    onChange={(e) => handleFilterChange('fieldOfStudy', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Fields</option>
                    {fieldsOfStudy.map(field => (
                      <option key={field} value={field}>{field}</option>
                    ))}
                  </select>
                </div>

                {/* Language Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Language Skills
                  </label>
                  <select
                    value={filters.language}
                    onChange={(e) => handleFilterChange('language', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Any Language</option>
                    {languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Students Grid */}
        {!loading && (
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {filteredStudents.length === allStudents.length 
                ? `All Students (${filteredStudents.length})`
                : `Showing ${filteredStudents.length} of ${allStudents.length} Students`}
            </h3>
            
            {filteredStudents.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">No students found</h4>
                <p className="text-gray-600 mb-4">Try adjusting your filters to see more results</p>
                <button
                  onClick={clearFilters}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Clear All Filters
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
                  <div 
                    key={student.id} 
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1 overflow-hidden border border-gray-100"
                  >
                    {/* Card Header with Gradient */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-5">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="text-xl font-bold text-white mb-1">{student.fullName}</h4>
                          <p className="text-blue-100 text-sm font-medium">{student.hostInstitution}</p>
                        </div>
                        <div className="bg-white bg-opacity-20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap">
                          📚 {student.fieldOfStudy}
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      {/* Info Grid */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-slate-50 p-3 rounded-lg">
                          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Program</div>
                          <div className="text-sm font-semibold text-gray-900">{student.fieldOfStudy}</div>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg">
                          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">From</div>
                          <div className="text-sm font-semibold text-gray-900">🌍 {student.nationality}</div>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg">
                          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Country</div>
                          <div className="text-sm font-semibold text-gray-900">{student.hostCountry}</div>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg">
                          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Institution</div>
                          <div className="text-sm font-semibold text-gray-900 truncate">
                            {student.hostInstitution ? `${student.hostInstitution.substring(0, 15)}...` : 'N/A'}
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      {student.bio && (
                        <p className="text-sm text-gray-700 leading-relaxed border-l-4 border-blue-300 pl-3 py-2 mb-4 italic">
                          {student.bio.length > 100 ? `${student.bio.substring(0, 100)}...` : student.bio}
                        </p>
                      )}

                      {/* Skills Tags */}
                      {student.skills && student.skills.length > 0 && (
                        <div className="mb-4">
                          <div className="text-xs font-semibold text-gray-700 uppercase mb-3">🎯 Key Skills</div>
                          <div className="flex flex-wrap gap-2">
                            {deduplicateSkills(student.skills).slice(0, 5).map((skill, idx) => (
                              <span
                                key={`${skill.skillName}-${idx}`}
                                className={`px-3 py-1 rounded-full text-xs font-medium ${getProficiencyColor(skill.proficiencyLevel)}`}
                              >
                                {skill.skillName}
                              </span>
                            ))}
                            {deduplicateSkills(student.skills).length > 5 && (
                              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                                +{deduplicateSkills(student.skills).length - 5}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3 mt-5">
                        <Link
                          href={`/students/${student.id}/profile`}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 text-center text-sm"
                        >
                          View Profile
                        </Link>
                        <button
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-blue-600 font-semibold py-2 px-4 rounded-lg transition duration-300 text-sm border border-gray-200"
                          onClick={() => alert(`Connect with ${student.fullName}`)}
                        >
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Featured Partners Section */}
      <div className="bg-gray-50 py-16 px-6 mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Featured Partners</h3>
            <p className="text-gray-600 text-lg mb-8">
              Trusted by leading educational institutions and diplomatic organizations worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Schools Partner Preview */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">🎓</span>
                <h4 className="text-2xl font-bold text-gray-900">Educational Partners</h4>
              </div>
              <p className="text-gray-600 mb-6">
                We work with leading universities and educational institutions across the globe to showcase their talented graduates and facilitate meaningful career connections.
              </p>
              <Link
                href="/partners?tab=schools"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                View All Schools →
              </Link>
            </div>

            {/* Embassies Partner Preview */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">🏛️</span>
                <h4 className="text-2xl font-bold text-gray-900">Diplomatic Partners</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Our partnerships with embassies and diplomatic organizations help support citizens pursuing international education and career opportunities abroad.
              </p>
              <Link
                href="/partners?tab=embassies"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                View All Embassies →
              </Link>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/partners"
              className="inline-block text-blue-600 hover:text-blue-800 font-bold text-lg"
            >
              Explore All Our Partners →
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2026 GraduateGlobal. Connecting international students to global opportunities.
          </p>
        </div>
      </footer>
    </div>
  );
}
