'use client';

interface ProfileData {
  fullName: string;
  dateOfBirth?: string;
  nationality: string;
  passportNumber?: string;
  hostCountry: string;
  hostInstitution: string;
  fieldOfStudy: string;
  enrollmentDate?: string;
  expectedGraduation?: string;
  bio: string;
  portfolioUrl?: string;
  skills: Array<{ skill_name: string; proficiency_level: string }>;
  education: Array<{ institution_name: string; degree_type: string; field_of_study: string }>;
  certifications: Array<{ certification_name: string; issuing_organization: string }>;
  languages: Array<{ language: string; proficiency_level: string }>;
}

interface ProfileTemplateProps {
  profile: ProfileData;
  template: 'professional' | 'creative' | 'minimal' | 'detailed';
}

// Professional Template - Clean, corporate style
const ProfessionalTemplate = ({ profile }: { profile: ProfileData }) => (
  <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl">
    {/* Header */}
    <div className="border-b-4 border-blue-600 pb-6 mb-6">
      <h1 className="text-4xl font-bold text-gray-900">{profile.fullName}</h1>
      <div className="mt-2 flex gap-6 text-sm text-gray-600">
        <span>📍 {profile.hostCountry}</span>
        <span>🎓 {profile.fieldOfStudy}</span>
        <span>🏢 {profile.hostInstitution}</span>
      </div>
    </div>

    {/* Bio */}
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-2">Professional Summary</h2>
      <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
    </div>

    {/* Education */}
    {profile.education && profile.education.length > 0 && (
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Education</h2>
        <div className="space-y-4">
          {profile.education.map((edu, idx) => (
            <div key={idx} className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-semibold text-gray-900">{edu.degree_type}</h3>
              <p className="text-gray-700">{edu.institution_name}</p>
              <p className="text-sm text-gray-600">{edu.field_of_study}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Skills */}
    {profile.skills && profile.skills.length > 0 && (
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {profile.skills.map((skill, idx) => (
            <div key={idx} className="bg-blue-50 border border-blue-200 rounded px-3 py-2">
              <p className="font-semibold text-gray-900 text-sm">{skill.skill_name}</p>
              <p className="text-xs text-gray-600 capitalize">{skill.proficiency_level}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Languages */}
    {profile.languages && profile.languages.length > 0 && (
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Languages</h2>
        <div className="flex flex-wrap gap-2">
          {profile.languages.map((lang, idx) => (
            <span key={idx} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm">
              {lang.language} - {lang.proficiency_level}
            </span>
          ))}
        </div>
      </div>
    )}
  </div>
);

// Creative Template - Colorful and modern
const CreativeTemplate = ({ profile }: { profile: ProfileData }) => (
  <div className="max-w-4xl">
    {/* Header */}
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8 mb-6 shadow-lg">
      <h1 className="text-5xl font-bold mb-2">{profile.fullName}</h1>
      <p className="text-lg opacity-90">{profile.fieldOfStudy} • {profile.hostInstitution}</p>
      <div className="mt-4 text-sm opacity-75">
        📍 {profile.hostCountry} • 🌍 {profile.nationality}
      </div>
    </div>

    {/* Bio */}
    <div className="bg-white rounded-lg p-6 mb-6 shadow">
      <h2 className="text-2xl font-bold text-purple-600 mb-3">About Me</h2>
      <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
    </div>

    {/* Skills - Cards Layout */}
    {profile.skills && profile.skills.length > 0 && (
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-purple-600 mb-4">Expertise</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {profile.skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-4 shadow hover:shadow-lg transition border-t-4 border-purple-600"
            >
              <p className="font-semibold text-gray-900">{skill.skill_name}</p>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full"
                  style={{
                    width:
                      skill.proficiency_level === 'beginner'
                        ? '33%'
                        : skill.proficiency_level === 'intermediate'
                          ? '66%'
                          : '100%',
                  }}
                ></div>
              </div>
              <p className="text-xs text-gray-600 mt-1 capitalize">{skill.proficiency_level}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Education */}
    {profile.education && profile.education.length > 0 && (
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-purple-600 mb-4">Education</h2>
        <div className="space-y-3">
          {profile.education.map((edu, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-4 shadow border-l-4 border-pink-500"
            >
              <h3 className="font-semibold text-lg text-gray-900">{edu.degree_type}</h3>
              <p className="text-gray-700">{edu.institution_name}</p>
              <p className="text-sm text-gray-600 mt-1">{edu.field_of_study}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Languages */}
    {profile.languages && profile.languages.length > 0 && (
      <div>
        <h2 className="text-2xl font-bold text-purple-600 mb-3">Languages</h2>
        <div className="flex flex-wrap gap-2">
          {profile.languages.map((lang, idx) => (
            <span
              key={idx}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm"
            >
              {lang.language}
            </span>
          ))}
        </div>
      </div>
    )}
  </div>
);

// Minimal Template - Clean and simple
const MinimalTemplate = ({ profile }: { profile: ProfileData }) => (
  <div className="max-w-3xl">
    {/* Header */}
    <div className="py-6 mb-8">
      <h1 className="text-3xl font-light text-gray-900">{profile.fullName}</h1>
      <p className="text-gray-600 mt-1">{profile.fieldOfStudy}</p>
      <p className="text-sm text-gray-500">{profile.hostInstitution} • {profile.hostCountry}</p>
    </div>

    {/* Bio */}
    <div className="mb-8">
      <p className="text-gray-700">{profile.bio}</p>
    </div>

    {/* Skills */}
    {profile.skills && profile.skills.length > 0 && (
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill, idx) => (
            <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 text-sm">
              {skill.skill_name}
            </span>
          ))}
        </div>
      </div>
    )}

    {/* Education */}
    {profile.education && profile.education.length > 0 && (
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Education</h2>
        <div className="space-y-3">
          {profile.education.map((edu, idx) => (
            <div key={idx}>
              <p className="font-semibold text-gray-900">{edu.degree_type}</p>
              <p className="text-gray-600">{edu.institution_name}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Languages */}
    {profile.languages && profile.languages.length > 0 && (
      <div>
        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Languages</h2>
        <div className="text-gray-700">
          {profile.languages.map((lang, idx) => (
            <p key={idx}>{lang.language}</p>
          ))}
        </div>
      </div>
    )}
  </div>
);

// Detailed Template - Comprehensive layout
const DetailedTemplate = ({ profile }: { profile: ProfileData }) => (
  <div className="max-w-4xl">
    {/* Header */}
    <div className="bg-gradient-to-b from-gray-50 to-white border-b-2 border-gray-200 p-8 mb-8 rounded-lg">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">{profile.fullName}</h1>
      <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
        <div>
          <p className="text-gray-600">Nationality</p>
          <p className="font-semibold text-gray-900">{profile.nationality}</p>
        </div>
        <div>
          <p className="text-gray-600">Host Country</p>
          <p className="font-semibold text-gray-900">{profile.hostCountry}</p>
        </div>
        <div>
          <p className="text-gray-600">Institution</p>
          <p className="font-semibold text-gray-900">{profile.hostInstitution}</p>
        </div>
        <div>
          <p className="text-gray-600">Field of Study</p>
          <p className="font-semibold text-gray-900">{profile.fieldOfStudy}</p>
        </div>
      </div>
    </div>

    {/* Bio */}
    <div className="bg-white rounded-lg p-6 mb-6 shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-3">Professional Summary</h2>
      <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
    </div>

    {/* Education */}
    {profile.education && profile.education.length > 0 && (
      <div className="bg-white rounded-lg p-6 mb-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Education</h2>
        <div className="space-y-4">
          {profile.education.map((edu, idx) => (
            <div key={idx} className="border-b pb-4 last:border-b-0">
              <h3 className="font-semibold text-gray-900">{edu.degree_type}</h3>
              <p className="text-gray-700">{edu.institution_name}</p>
              <p className="text-sm text-gray-600">{edu.field_of_study}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Skills and Certifications Side by Side */}
    <div className="grid md:grid-cols-2 gap-6 mb-6">
      {profile.skills && profile.skills.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Skills</h2>
          <div className="space-y-2">
            {profile.skills.map((skill, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-gray-700">{skill.skill_name}</span>
                <span className="text-xs text-gray-500 capitalize">{skill.proficiency_level}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {profile.certifications && profile.certifications.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Certifications</h2>
          <div className="space-y-3">
            {profile.certifications.map((cert, idx) => (
              <div key={idx}>
                <p className="font-semibold text-gray-900">{cert.certification_name}</p>
                <p className="text-sm text-gray-600">{cert.issuing_organization}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>

    {/* Languages */}
    {profile.languages && profile.languages.length > 0 && (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Languages</h2>
        <div className="grid grid-cols-2 gap-3">
          {profile.languages.map((lang, idx) => (
            <div key={idx} className="flex items-center">
              <span className="text-gray-700">{lang.language}</span>
              <span className="ml-auto text-sm text-gray-600 capitalize">{lang.proficiency_level}</span>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

export const ProfileTemplate = ({ profile, template }: ProfileTemplateProps) => {
  switch (template) {
    case 'creative':
      return <CreativeTemplate profile={profile} />;
    case 'minimal':
      return <MinimalTemplate profile={profile} />;
    case 'detailed':
      return <DetailedTemplate profile={profile} />;
    case 'professional':
    default:
      return <ProfessionalTemplate profile={profile} />;
  }
};

export const TemplateSelector = ({
  selectedTemplate,
  onChange,
}: {
  selectedTemplate: string;
  onChange: (template: 'professional' | 'creative' | 'minimal' | 'detailed') => void;
}) => {
  const templates = [
    { id: 'professional', label: 'Professional', icon: '📊', description: 'Clean corporate style' },
    { id: 'creative', label: 'Creative', icon: '🎨', description: 'Modern and colorful' },
    { id: 'minimal', label: 'Minimal', icon: '✨', description: 'Simple and elegant' },
    { id: 'detailed', label: 'Detailed', icon: '📋', description: 'Comprehensive layout' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Display Template</h3>
      <p className="text-sm text-gray-600 mb-4">Choose how your profile appears to employers and schools</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onChange(template.id as 'professional' | 'creative' | 'minimal' | 'detailed')}
            className={`p-4 rounded-lg border-2 transition text-center ${
              selectedTemplate === template.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-2xl mb-2">{template.icon}</div>
            <p className="font-semibold text-gray-900 text-sm">{template.label}</p>
            <p className="text-xs text-gray-600 mt-1">{template.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
