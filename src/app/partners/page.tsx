'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface School {
  id: string;
  name: string;
  country: string;
  logo_url?: string;
  website?: string;
}

interface Embassy {
  id: string;
  embassy_name: string;
  represented_country: string;
  host_country: string;
  location?: string;
  contact_info?: string;
}

export default function PartnersPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [embassies, setEmbassies] = useState<Embassy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'schools' | 'embassies'>('schools');

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const [schoolRes, embassyRes] = await Promise.all([
          fetch('/api/public/schools'),
          fetch('/api/public/embassies')
        ]);

        if (schoolRes.ok) {
          const schoolData = await schoolRes.json();
          setSchools(Array.isArray(schoolData) ? schoolData.sort((a: School, b: School) => a.name.localeCompare(b.name)) : []);
        }

        if (embassyRes.ok) {
          const embassyData = await embassyRes.json();
          setEmbassies(Array.isArray(embassyData) ? embassyData.sort((a: Embassy, b: Embassy) => a.represented_country.localeCompare(b.represented_country)) : []);
        }
      } catch (err) {
        console.error('Error fetching partners:', err);
        setError('Failed to load partners. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            🌍 GraduateGlobal
          </Link>
          <div className="flex gap-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">
              About
            </Link>
            <Link href="/partners" className="text-blue-600 font-semibold">
              Partners
            </Link>
            <Link href="/auth/login" className="text-gray-700 hover:text-blue-600 transition">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Our Partners</h1>
          <p className="text-xl opacity-90">
            Trusted educational institutions and diplomatic organizations working with GraduateGlobal
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">{schools.length}+</div>
            <p className="text-gray-700 font-semibold">Educational Partners</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">{embassies.length}+</div>
            <p className="text-gray-700 font-semibold">Diplomatic Partners</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">{schools.length + embassies.length}+</div>
            <p className="text-gray-700 font-semibold">Countries Represented</p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 border-b border-gray-200 mb-8">
            <button
              onClick={() => setActiveTab('schools')}
              className={`pb-4 px-4 font-semibold border-b-2 transition ${
                activeTab === 'schools'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              🎓 Educational Institutions ({schools.length})
            </button>
            <button
              onClick={() => setActiveTab('embassies')}
              className={`pb-4 px-4 font-semibold border-b-2 transition ${
                activeTab === 'embassies'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              🏛️ Diplomatic Partners ({embassies.length})
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading partners...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <p className="text-red-800 font-semibold">{error}</p>
            </div>
          )}

          {/* Schools Tab */}
          {activeTab === 'schools' && !loading && schools.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No school partners listed yet.</p>
            </div>
          )}

          {activeTab === 'schools' && !loading && schools.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schools.map((school) => (
                <div key={school.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                  <div className="flex items-start gap-4">
                    {school.logo_url ? (
                      <img
                        src={school.logo_url}
                        alt={school.name}
                        className="w-12 h-12 object-contain flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">🎓</span>
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{school.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">📍 {school.country}</p>
                      {school.website && (
                        <a
                          href={school.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline text-sm font-semibold"
                        >
                          Visit Website →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Embassies Tab */}
          {activeTab === 'embassies' && !loading && embassies.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No embassy partners listed yet.</p>
            </div>
          )}

          {activeTab === 'embassies' && !loading && embassies.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6">
              {embassies.map((embassy) => (
                <div key={embassy.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-amber-100 rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">🏛️</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{embassy.represented_country}</h3>
                      <p className="text-sm text-gray-600">{embassy.embassy_name}</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-700 border-t pt-4">
                    <p>
                      <span className="font-semibold text-gray-900">Location:</span> {embassy.host_country}
                      {embassy.location && ` - ${embassy.location}`}
                    </p>
                    {embassy.contact_info && (
                      <p>
                        <span className="font-semibold text-gray-900">Contact:</span> {embassy.contact_info}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Partnership Benefits Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Partner With Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">📚 For Educational Institutions</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Showcase alumni success stories and career outcomes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Build bridges with employers in students' home countries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Access a global network of educational partners</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Increase student employability and career satisfaction</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">🏛️ For Diplomatic Organizations</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Support citizens' career advancement abroad</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Foster international business connections</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Strengthen cultural and economic ties</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">✓</span>
                  <span>Track and support diaspora communities</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Interest Section */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto bg-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Interested in Partnering?</h2>
          <p className="text-gray-700 mb-6">
            We're always looking to expand our network of educational institutions and diplomatic organizations. If your institution would like to join GraduateGlobal, we'd love to hear from you.
          </p>
          <a
            href="mailto:partners@graduateglobal.com"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
