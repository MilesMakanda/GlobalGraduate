'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface School {
  id: string;
  name: string;
  country: string;
  logo_url?: string;
}

interface Embassy {
  id: string;
  embassy_name: string;
  represented_country: string;
  host_country: string;
}

export default function AboutPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [embassies, setEmbassies] = useState<Embassy[]>([]);
  const [loadingPartners, setLoadingPartners] = useState(true);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const [schoolRes, embassyRes] = await Promise.all([
          fetch('/api/public/schools'),
          fetch('/api/public/embassies')
        ]);
        
        if (schoolRes.ok) {
          const schoolData = await schoolRes.json();
          setSchools(Array.isArray(schoolData) ? schoolData : []);
        }
        
        if (embassyRes.ok) {
          const embassyData = await embassyRes.json();
          setEmbassies(Array.isArray(embassyData) ? embassyData : []);
        }
      } catch (error) {
        console.error('Error fetching partners:', error);
      } finally {
        setLoadingPartners(false);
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
            <Link href="/about" className="text-blue-600 font-semibold">
              About
            </Link>
            <Link href="/partners" className="text-gray-700 hover:text-blue-600 transition">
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
          <h1 className="text-5xl font-bold mb-6">About GraduateGlobal</h1>
          <p className="text-xl opacity-90">
            Bridging international talent with global opportunities
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              GraduateGlobal is dedicated to connecting international students who have acquired specialized skills and knowledge abroad with home-country companies seeking to enhance their competitive advantage. We recognize that students returning from studies abroad bring more than just academic qualifications—they bring global perspectives, international networks, and valuable experience that can transform businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* What We Do */}
            <div className="bg-blue-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">What We Do</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span>Connect talented graduates with domestic companies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span>Showcase skills acquired through international education</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span>Create bridges between international businesses</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span>Facilitate cultural and business partnerships</span>
                </li>
              </ul>
            </div>

            {/* Key Benefits */}
            <div className="bg-green-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">For Companies</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-3">+</span>
                  <span>Access talent with international experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-3">+</span>
                  <span>Build connections with overseas markets</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-3">+</span>
                  <span>Employ cultural interpreters and liaisons</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-3">+</span>
                  <span>Expand operational reach globally</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Use Cases */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">How We Create Value</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="border-l-4 border-blue-600 pl-6 py-4">
                <h4 className="text-xl font-bold text-gray-900 mb-2">💼 Operational Excellence</h4>
                <p className="text-gray-700">
                  Graduates returning from top international institutions bring proven methodologies and best practices to accelerate your company's growth and efficiency.
                </p>
              </div>

              <div className="border-l-4 border-purple-600 pl-6 py-4">
                <h4 className="text-xl font-bold text-gray-900 mb-2">🌐 Global Expansion</h4>
                <p className="text-gray-700">
                  Our talent pool serves as a natural bridge for companies looking to expand internationally, with employees who understand multiple markets firsthand.
                </p>
              </div>

              <div className="border-l-4 border-indigo-600 pl-6 py-4">
                <h4 className="text-xl font-bold text-gray-900 mb-2">🗣️ Cultural Liaison</h4>
                <p className="text-gray-700">
                  Multilingual professionals who can serve as interpreters and cultural ambassadors between your company and international business partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Preview Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Our Partners</h2>
          <p className="text-lg text-gray-700 text-center mb-12">
            We collaborate with leading educational institutions and diplomatic organizations worldwide
          </p>

          {loadingPartners ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading partners...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Schools Section */}
              {schools.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    🎓 Partner Schools ({schools.length})
                  </h3>
                  <div className="space-y-3">
                    {schools.slice(0, 5).map((school) => (
                      <div key={school.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <p className="font-semibold text-gray-900">{school.name}</p>
                        <p className="text-sm text-gray-600">{school.country}</p>
                      </div>
                    ))}
                  </div>
                  {schools.length > 5 && (
                    <p className="text-sm text-blue-600 mt-4 font-semibold">
                      +{schools.length - 5} more schools
                    </p>
                  )}
                </div>
              )}

              {/* Embassies Section */}
              {embassies.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    🏛️ Partner Embassies ({embassies.length})
                  </h3>
                  <div className="space-y-3">
                    {embassies.slice(0, 5).map((embassy) => (
                      <div key={embassy.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <p className="font-semibold text-gray-900">{embassy.represented_country}</p>
                        <p className="text-sm text-gray-600">{embassy.embassy_name} in {embassy.host_country}</p>
                      </div>
                    ))}
                  </div>
                  {embassies.length > 5 && (
                    <p className="text-sm text-blue-600 mt-4 font-semibold">
                      +{embassies.length - 5} more embassies
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              href="/partners"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              View All Partners
            </Link>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-gray-900 mb-2">Trust</h3>
              <p className="text-gray-700 text-sm">Building reliable connections between students and employers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="font-bold text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-700 text-sm">Championing quality talent and opportunities</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="font-bold text-gray-900 mb-2">Connection</h3>
              <p className="text-gray-700 text-sm">Bridging global talents with local opportunities</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-bold text-gray-900 mb-2">Growth</h3>
              <p className="text-gray-700 text-sm">Empowering careers and businesses to thrive</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of international students and employers on GraduateGlobal
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/auth/login"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold"
            >
              Student Login
            </Link>
            <Link
              href="/auth/login"
              className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition font-semibold"
            >
              Employer Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
