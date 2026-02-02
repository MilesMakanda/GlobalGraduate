'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface StudentProfile {
  id: string;
  email: string;
  fullName: string;
  nationality: string;
  hostCountry: string;
  hostInstitution: string;
  fieldOfStudy: string;
  bio: string;
  profilePhotoUrl?: string;
  portfolioUrl?: string;
  enrollmentDate?: string;
  expectedGraduation?: string;
  phoneNumber?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  instagramUrl?: string;
  skills: Array<{
    skillName: string;
    proficiencyLevel: string;
    proficiencyPercentage?: number;
    dateAcquired?: string;
  }>;
  education: Array<{
    institutionName: string;
    degreeType: string;
    fieldOfStudy: string;
    startDate: string;
    endDate?: string;
    gpa?: string;
    description?: string;
    country?: string;
    achievements?: string;
  }>;
  certifications: Array<{
    name: string;
    issuingOrganization: string;
    issueDate: string;
    expirationDate?: string;
    credentialId?: string;
    credentialUrl?: string;
    description?: string;
  }>;
  languages: Array<{
    language: string;
    proficiencyLevel: string;
    certification?: string;
  }>;
  experience: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate?: string;
    description?: string;
    location?: string;
    achievements?: string;
  }>;
  accomplishments: Array<{
    title: string;
    description?: string;
    dateAchieved: string;
    category?: string;
  }>;
}

export default function StudentProfilePage() {
  const params = useParams();
  const studentId = params.student_id as string;
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`/api/students/${studentId}/profile`);
        if (!response.ok) {
          throw new Error('Failed to fetch profile');
        }
        const data = await response.json();
        setProfile(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      fetchProfile();
    }
  }, [studentId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading profile...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-red-600 mb-4">{error || 'Profile not found'}</div>
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
    });
  };

  const getSkillColor = (proficiency: string | undefined) => {
    if (!proficiency) return 'bg-gray-400';
    switch (proficiency.toLowerCase()) {
      case 'expert': return 'bg-green-500';
      case 'advanced': return 'bg-blue-500';
      case 'intermediate': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  const getSkillWidth = (proficiency: string | undefined, percentage?: number) => {
    if (percentage) return `${percentage}%`;
    if (!proficiency) return '40%';
    switch (proficiency.toLowerCase()) {
      case 'expert': return '95%';
      case 'advanced': return '80%';
      case 'intermediate': return '60%';
      default: return '40%';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-blue-600 hover:underline mb-6 inline-block">
          ← Back to Students
        </Link>

        {/* Print-friendly resume layout */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Header Section - Professional Resume Style */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
              {profile.profilePhotoUrl && (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="w-32 h-32 rounded-full border-4 border-white object-cover mx-auto lg:mx-0"
                />
              )}
              <div className="flex-1 text-center lg:text-left">
                <h1 className="text-4xl font-bold mb-2">{profile.fullName}</h1>
                <p className="text-xl text-blue-100 mb-4">{profile.fieldOfStudy}</p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm">
                  <span>📍 {profile.hostCountry}</span>
                  <span>🏛️ {profile.hostInstitution}</span>
                  <span>🌍 {profile.nationality}</span>
                </div>
                
                {/* Contact Information */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4 text-sm bg-blue-500 bg-opacity-20 rounded-lg p-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-blue-50 hover:text-white transition font-medium flex items-center gap-1"
                  >
                    ✉️ {profile.email}
                  </a>
                  {profile.phoneNumber && (
                    <a
                      href={`tel:${profile.phoneNumber}`}
                      className="text-blue-50 hover:text-white transition font-medium flex items-center gap-1"
                    >
                      📞 {profile.phoneNumber}
                    </a>
                  )}
                </div>
                
                {/* Social Links */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4">
                  {profile.twitterUrl && (
                    <a
                      href={profile.twitterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Twitter"
                      className="text-blue-100 hover:text-white transition"
                    >
                      𝕏 Twitter
                    </a>
                  )}
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-100 hover:text-white transition"
                    >
                      LinkedIn
                    </a>
                  )}
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-100 hover:text-white transition"
                    >
                      GitHub
                    </a>
                  )}
                  {profile.instagramUrl && (
                    <a
                      href={profile.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Instagram"
                      className="text-blue-100 hover:text-white transition"
                    >
                      📷 Instagram
                    </a>
                  )}
                  {profile.portfolioUrl && (
                    <a
                      href={profile.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-100 hover:text-white transition"
                    >
                      Portfolio
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Professional Summary */}
            {profile.bio && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                  Professional Summary
                </h2>
                <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
              </section>
            )}

            {/* Skills - Interactive Section */}
            {profile.skills && profile.skills.length > 0 && (
              <section className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-blue-600 pb-2 flex items-center gap-2">
                  <span>⚡</span> Technical Skills & Proficiency
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  {profile.skills.map((skill, idx) => {
                    const percentage = skill.proficiencyPercentage || 
                      (skill.proficiencyLevel?.toLowerCase() === 'expert' ? 95 : 
                       skill.proficiencyLevel?.toLowerCase() === 'advanced' ? 80 : 
                       skill.proficiencyLevel?.toLowerCase() === 'intermediate' ? 60 : 40);
                    
                    const colorClass = 
                      percentage >= 90 ? 'bg-green-500' : 
                      percentage >= 75 ? 'bg-blue-500' : 
                      percentage >= 60 ? 'bg-yellow-500' : 'bg-gray-400';

                    return (
                      <div key={idx} className="group relative">
                        <div className="flex justify-between items-end mb-1">
                          <span className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                            {skill.skillName}
                          </span>
                          <span className="text-xs font-mono text-gray-500">
                            {skill.proficiencyLevel} ({percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                          <div 
                            className={`h-2.5 rounded-full ${colorClass} transition-all duration-1000 ease-out group-hover:shadow-[0_0_8px_rgba(59,130,246,0.6)]`}
                            style={{ width: `${percentage}%` }} // Inline style for dynamic width
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Education */}
            {profile.education && profile.education.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-blue-600 pb-2">
                  🎓 Education
                </h2>
                <div className="space-y-4">
                  {profile.education.map((edu, index) => (
                    <div key={index} className="bg-gradient-to-r from-blue-50 to-transparent border-l-4 border-blue-500 rounded-lg p-5">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900">
                            {edu.degreeType} in {edu.fieldOfStudy}
                          </h3>
                          <p className="text-blue-600 font-semibold text-lg mt-1">{edu.institutionName}</p>
                          {edu.country && (
                            <p className="text-sm text-gray-600 mt-1">📍 {edu.country}</p>
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-700 bg-white px-3 py-1 rounded whitespace-nowrap">
                          {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : 'Present'}
                        </span>
                      </div>
                      {edu.gpa && (
                        <p className="text-sm text-gray-700 mb-2 font-medium">📊 GPA: <span className="font-bold text-blue-600">{edu.gpa}</span></p>
                      )}
                      {edu.achievements && (
                        <p className="text-gray-700 text-sm">🏆 {edu.achievements}</p>
                      )}
                      {edu.description && (
                        <p className="text-gray-700 text-sm mt-2">{edu.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Work Experience */}
            {profile.experience && profile.experience.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-blue-600 pb-2">
                  💼 Work Experience
                </h2>
                <div className="space-y-4">
                  {profile.experience.map((exp, index) => (
                    <div key={index} className="bg-gradient-to-r from-green-50 to-transparent border-l-4 border-green-500 rounded-lg p-5">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                          <p className="text-green-600 font-semibold text-lg">{exp.company}</p>
                          {exp.location && (
                            <p className="text-sm text-gray-600 mt-1">📍 {exp.location}</p>
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-700 bg-white px-3 py-1 rounded whitespace-nowrap">
                          {formatDate(exp.startDate)} - {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                        </span>
                      </div>
                      {exp.description && (
                        <p className="text-gray-700 text-sm mt-3">{exp.description}</p>
                      )}
                      {exp.achievements && (
                        <p className="text-gray-700 text-sm mt-2">🏆 {exp.achievements}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills - DUPLICATE REMOVED - Now featured earlier */}

            {/* Languages */}
            {profile.languages && profile.languages.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                  🌐 Languages
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profile.languages.map((lang, index) => (
                    <div key={index} className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400">
                      <h3 className="font-semibold text-gray-900 text-lg">{lang.language}</h3>
                      <p className="text-purple-600 font-medium text-sm mt-1">
                        {lang.proficiencyLevel || 'Not specified'}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {profile.certifications && profile.certifications.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                  📜 Certifications & Credentials
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profile.certifications.map((cert, index) => (
                    <div key={index} className="bg-gradient-to-r from-purple-50 to-transparent p-5 rounded-lg border-l-4 border-purple-500">
                      <h3 className="font-bold text-gray-900 text-lg">{cert.name}</h3>
                      <p className="text-purple-600 font-semibold mt-1">{cert.issuingOrganization}</p>
                      <p className="text-xs text-gray-600 mt-2">
                        📅 Issued: {formatDate(cert.issueDate)}
                        {cert.expirationDate && ` • Expires: ${formatDate(cert.expirationDate)}`}
                      </p>
                      {cert.credentialId && (
                        <p className="text-xs text-gray-600 mt-1">🆔 ID: {cert.credentialId}</p>
                      )}
                      {cert.description && (
                        <p className="text-sm text-gray-700 mt-2">{cert.description}</p>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-800 font-semibold mt-3 inline-flex items-center gap-1"
                        >
                          🔗 View Credential
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* DUPLICATE Languages section removed - using the one moved earlier */}

            {/* Accomplishments */}
            {profile.accomplishments && profile.accomplishments.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                  🏆 Achievements & Accomplishments
                </h2>
                <div className="space-y-3">
                  {profile.accomplishments.map((accomplishment, index) => (
                    <div key={index} className="flex items-start space-x-4 bg-amber-50 p-4 rounded-lg border-l-4 border-amber-400">
                      <div className="flex-shrink-0 text-2xl">🌟</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{accomplishment.title}</h3>
                        {accomplishment.description && (
                          <p className="text-gray-700 text-sm mt-1">{accomplishment.description}</p>
                        )}
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-600">
                          <span>📅 {formatDate(accomplishment.dateAchieved)}</span>
                          {accomplishment.category && (
                            <span className="bg-amber-200 text-amber-800 px-2 py-1 rounded-full font-semibold">{accomplishment.category}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Academic Timeline */}
            {profile.enrollmentDate && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-2">
                  Current Studies
                </h2>
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{profile.hostInstitution}</h3>
                      <p className="text-gray-700">
                        <strong>Started:</strong> {formatDate(profile.enrollmentDate)}
                      </p>
                      {profile.expectedGraduation && (
                        <p className="text-gray-700">
                          <strong>Expected Graduation:</strong> {formatDate(profile.expectedGraduation)}
                        </p>
                      )}
                    </div>
                    <div className="text-left md:text-right">
                      <div className="bg-white px-4 py-2 rounded-lg shadow-sm mb-2 border border-blue-100">
                         <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Supporting Embassy</p>
                         <p className="text-blue-700 font-bold flex items-center gap-2">
                           🏛️ Embassy of {profile.nationality || 'Student Origin'}
                         </p>
                      </div>
                      <p className="text-sm text-gray-600">International Student Program</p>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Print Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => window.print()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            📄 Print Resume
          </button>
        </div>
      </div>
    </div>
  );
}
