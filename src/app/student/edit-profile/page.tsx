'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { ProfileTemplate, TemplateSelector } from '@/components/ProfileTemplate';
import { DashboardNav } from '@/components/common/DashboardNav';
import Link from 'next/link';

interface Skill {
  id?: string;
  skill_name: string;
  proficiency_level: string;
  proficiency_percentage?: number;
  date_acquired?: string;
}

interface Education {
  id?: string;
  institution_name: string;
  degree_type: string;
  field_of_study: string;
  start_date?: string;
  end_date?: string;
  is_current: boolean;
  gpa?: string;
  achievements?: string;
  country?: string;
}

interface Certification {
  id?: string;
  certification_name: string;
  issuing_organization: string;
  issue_date?: string;
  expiry_date?: string;
  credential_id?: string;
  credential_url?: string;
  description?: string;
  skills_gained?: string[];
}

interface Language {
  id?: string;
  language: string;
  proficiency_level: string;
  is_native: boolean;
}

interface WorkExperience {
  id?: string;
  company_name: string;
  position: string;
  start_date?: string;
  end_date?: string;
  is_current: boolean;
  location?: string;
  description?: string;
  achievements?: string;
  skills_used?: string[];
}

interface StudentProfile {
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
  profileDisplayTemplate?: string;
  phoneNumber?: string;
  email?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  instagramUrl?: string;
  skills: Skill[];
  education: Education[];
  certifications: Certification[];
  languages: Language[];
  workExperience: WorkExperience[];
}

export default function EditProfilePage() {
  const router = useRouter();
  const { isAuthenticated, role, isLoading } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [editForm, setEditForm] = useState<StudentProfile>({
    fullName: '',
    nationality: '',
    hostCountry: '',
    hostInstitution: '',
    fieldOfStudy: '',
    bio: '',
    profileDisplayTemplate: 'professional',
    phoneNumber: '',
    email: '',
    twitterUrl: '',
    linkedinUrl: '',
    githubUrl: '',
    instagramUrl: '',
    skills: [],
    education: [],
    certifications: [],
    languages: [],
    workExperience: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [selectedTemplate, setSelectedTemplate] = useState<'professional' | 'creative' | 'minimal' | 'detailed'>('professional');

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || role !== 'student')) {
      router.push('/unauthorized');
    }
  }, [isAuthenticated, role, isLoading, router]);

  useEffect(() => {
    const fetchProfile = async () => {
      if (isLoading || !isAuthenticated) return;

      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/students/profile-complete', {
          credentials: 'include',
        });

        if (response.status === 401) {
          router.push('/auth/login');
          return;
        }

        if (!response.ok) {
          throw new Error('Failed to fetch profile');
        }

        const data = await response.json();
        setProfile(data);
        setEditForm({
          fullName: data.full_name || '',
          dateOfBirth: data.date_of_birth || '',
          nationality: data.nationality || '',
          passportNumber: data.passport_number || '',
          hostCountry: data.host_country || '',
          hostInstitution: data.host_institution || '',
          fieldOfStudy: data.field_of_study || '',
          enrollmentDate: data.enrollment_date || '',
          expectedGraduation: data.expected_graduation || '',
          bio: data.bio || '',
          portfolioUrl: data.portfolio_url || '',
          profileDisplayTemplate: data.profile_display_template || 'professional',
          phoneNumber: data.phone_number || '',
          email: data.email || '',
          twitterUrl: data.twitter_url || '',
          linkedinUrl: data.linkedin_url || '',
          githubUrl: data.github_url || '',
          instagramUrl: data.instagram_url || '',
          skills: data.skills || [],
          education: data.education || [],
          certifications: data.certifications || [],
          languages: data.languages || [],
          workExperience: data.workExperience || [],
        });
        setSelectedTemplate(data.profile_display_template || 'professional');
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError('Failed to load profile. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (!isLoading && isAuthenticated) {
      fetchProfile();
    }
  }, [isLoading, isAuthenticated, router]);

  const handleSave = async () => {
    if (!editForm) return;

    try {
      setSaving(true);
      setError(null);
      setSaveSuccess(false);

      const response = await fetch('/api/students/profile-complete', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to save profile');
      }

      setProfile(editForm);
      setSaveSuccess(true);
      setTimeout(() => {
        router.push('/student/dashboard');
      }, 1500);
    } catch (err) {
      console.error('Error saving profile:', err);
      setError(err instanceof Error ? err.message : 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  // Helper functions for adding/removing items
  const addSkill = () => {
    setEditForm({
      ...editForm,
      skills: [...editForm.skills, { skill_name: '', proficiency_level: 'beginner', proficiency_percentage: 0 }]
    });
  };

  const removeSkill = (index: number) => {
    setEditForm({
      ...editForm,
      skills: editForm.skills.filter((_, i) => i !== index)
    });
  };

  const addEducation = () => {
    setEditForm({
      ...editForm,
      education: [...editForm.education, { 
        institution_name: '', 
        degree_type: '', 
        field_of_study: '', 
        is_current: false 
      }]
    });
  };

  const removeEducation = (index: number) => {
    setEditForm({
      ...editForm,
      education: editForm.education.filter((_, i) => i !== index)
    });
  };

  const addCertification = () => {
    setEditForm({
      ...editForm,
      certifications: [...editForm.certifications, { 
        certification_name: '', 
        issuing_organization: '',
        skills_gained: []
      }]
    });
  };

  const removeCertification = (index: number) => {
    setEditForm({
      ...editForm,
      certifications: editForm.certifications.filter((_, i) => i !== index)
    });
  };

  const addLanguage = () => {
    setEditForm({
      ...editForm,
      languages: [...editForm.languages, { 
        language: '', 
        proficiency_level: 'beginner', 
        is_native: false 
      }]
    });
  };

  const removeLanguage = (index: number) => {
    setEditForm({
      ...editForm,
      languages: editForm.languages.filter((_, i) => i !== index)
    });
  };

  const addWorkExperience = () => {
    setEditForm({
      ...editForm,
      workExperience: [...editForm.workExperience, { 
        company_name: '', 
        position: '', 
        is_current: false,
        skills_used: []
      }]
    });
  };

  const removeWorkExperience = (index: number) => {
    setEditForm({
      ...editForm,
      workExperience: editForm.workExperience.filter((_, i) => i !== index)
    });
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: '👤' },
    { id: 'skills', label: 'Skills', icon: '🎯' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'certifications', label: 'Certifications', icon: '📜' },
    { id: 'languages', label: 'Languages', icon: '🌍' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'template', label: 'Profile Display', icon: '🎨' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <DashboardNav />
      
      <div className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/student/dashboard" className="text-blue-600 hover:underline mb-6 inline-block">
            ← Back to Dashboard
          </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
            <h1 className="text-3xl font-bold text-white">Edit Your Profile</h1>
            <p className="text-blue-100 mt-2">Complete your profile to get found by employers</p>
          </div>

          {error && (
            <div className="mx-6 mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {saveSuccess && (
            <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
              Profile updated successfully! Redirecting...
            </div>
          )}

          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
            className="p-6"
          >
            {/* Basic Info Tab */}
            {activeTab === 'basic' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Basic Information</h2>
                
                {/* School-provided fields notice */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-blue-800">
                    <strong>ℹ️ Note:</strong> The fields marked with 🔒 are set by your school and can only be changed by school administrators. 
                    For changes to these details, please contact your school.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name * 🔒
                    </label>
                    <input
                      type="text"
                      value={editForm.fullName}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={editForm.dateOfBirth}
                      onChange={(e) => setEditForm({ ...editForm, dateOfBirth: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nationality
                    </label>
                    <input
                      type="text"
                      value={editForm.nationality}
                      onChange={(e) => setEditForm({ ...editForm, nationality: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Passport Number
                    </label>
                    <input
                      type="text"
                      value={editForm.passportNumber}
                      onChange={(e) => setEditForm({ ...editForm, passportNumber: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Host Country * 🔒
                    </label>
                    <input
                      type="text"
                      value={editForm.hostCountry}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Host Institution * 🔒
                    </label>
                    <input
                      type="text"
                      value={editForm.hostInstitution}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Field of Study * 🔒
                    </label>
                    <input
                      type="text"
                      value={editForm.fieldOfStudy}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enrollment Date 🔒
                    </label>
                    <input
                      type="date"
                      value={editForm.enrollmentDate || ''}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expected Graduation 🔒
                    </label>
                    <input
                      type="date"
                      value={editForm.expectedGraduation || ''}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Portfolio URL
                    </label>
                    <input
                      type="url"
                      value={editForm.portfolioUrl || ''}
                      onChange={(e) => setEditForm({ ...editForm, portfolioUrl: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={editForm.phoneNumber || ''}
                      onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., +1 (555) 123-4567"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={editForm.email || ''}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Social Media Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Social Media Links (Optional)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Twitter URL
                      </label>
                      <input
                        type="url"
                        value={editForm.twitterUrl || ''}
                        onChange={(e) => setEditForm({ ...editForm, twitterUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://twitter.com/yourhandle"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        value={editForm.linkedinUrl || ''}
                        onChange={(e) => setEditForm({ ...editForm, linkedinUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://linkedin.com/in/yourprofile"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        GitHub URL
                      </label>
                      <input
                        type="url"
                        value={editForm.githubUrl || ''}
                        onChange={(e) => setEditForm({ ...editForm, githubUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://github.com/yourprofile"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={editForm.instagramUrl || ''}
                        onChange={(e) => setEditForm({ ...editForm, instagramUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://instagram.com/yourprofile"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio
                  </label>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell us about yourself..."
                  />
                </div>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Skills</h2>
                  <button
                    type="button"
                    onClick={addSkill}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Add Skill
                  </button>
                </div>

                {editForm.skills.map((skill, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Skill #{index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => removeSkill(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Skill Name
                        </label>
                        <input
                          type="text"
                          value={skill.skill_name}
                          onChange={(e) => {
                            const newSkills = [...editForm.skills];
                            newSkills[index] = { ...skill, skill_name: e.target.value };
                            setEditForm({ ...editForm, skills: newSkills });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Proficiency Level
                        </label>
                        <select
                          value={skill.proficiency_level}
                          onChange={(e) => {
                            const newSkills = [...editForm.skills];
                            newSkills[index] = { ...skill, proficiency_level: e.target.value };
                            setEditForm({ ...editForm, skills: newSkills });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="beginner">Beginner</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                          <option value="expert">Expert</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Proficiency % (0-100)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={skill.proficiency_percentage || 0}
                          onChange={(e) => {
                            const newSkills = [...editForm.skills];
                            newSkills[index] = { ...skill, proficiency_percentage: parseInt(e.target.value) };
                            setEditForm({ ...editForm, skills: newSkills });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Education Tab */}
            {activeTab === 'education' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Education History</h2>
                  <button
                    type="button"
                    onClick={addEducation}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Add Education
                  </button>
                </div>

                {editForm.education.map((edu, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Education #{index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Institution Name</label>
                        <input
                          type="text"
                          value={edu.institution_name}
                          onChange={(e) => {
                            const newEducation = [...editForm.education];
                            newEducation[index] = { ...edu, institution_name: e.target.value };
                            setEditForm({ ...editForm, education: newEducation });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Degree Type</label>
                        <select
                          value={edu.degree_type}
                          onChange={(e) => {
                            const newEducation = [...editForm.education];
                            newEducation[index] = { ...edu, degree_type: e.target.value };
                            setEditForm({ ...editForm, education: newEducation });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select Degree</option>
                          <option value="High School">High School</option>
                          <option value="Associate's">Associate's</option>
                          <option value="Bachelor's">Bachelor's</option>
                          <option value="Master's">Master's</option>
                          <option value="PhD">PhD</option>
                          <option value="Certificate">Certificate</option>
                          <option value="Diploma">Diploma</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Field of Study</label>
                        <input
                          type="text"
                          value={edu.field_of_study}
                          onChange={(e) => {
                            const newEducation = [...editForm.education];
                            newEducation[index] = { ...edu, field_of_study: e.target.value };
                            setEditForm({ ...editForm, education: newEducation });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                        <input
                          type="text"
                          value={edu.country || ''}
                          onChange={(e) => {
                            const newEducation = [...editForm.education];
                            newEducation[index] = { ...edu, country: e.target.value };
                            setEditForm({ ...editForm, education: newEducation });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input
                          type="date"
                          value={edu.start_date || ''}
                          onChange={(e) => {
                            const newEducation = [...editForm.education];
                            newEducation[index] = { ...edu, start_date: e.target.value };
                            setEditForm({ ...editForm, education: newEducation });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                        <input
                          type="date"
                          value={edu.end_date || ''}
                          onChange={(e) => {
                            const newEducation = [...editForm.education];
                            newEducation[index] = { ...edu, end_date: e.target.value };
                            setEditForm({ ...editForm, education: newEducation });
                          }}
                          disabled={edu.is_current}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        />
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={edu.is_current}
                          onChange={(e) => {
                            const newEducation = [...editForm.education];
                            newEducation[index] = { ...edu, is_current: e.target.checked, end_date: e.target.checked ? '' : edu.end_date };
                            setEditForm({ ...editForm, education: newEducation });
                          }}
                          className="mr-2"
                        />
                        Currently studying here
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Certifications Tab */}
            {activeTab === 'certifications' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Certifications</h2>
                  <button
                    type="button"
                    onClick={addCertification}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Add Certification
                  </button>
                </div>

                {editForm.certifications.map((cert, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Certification #{index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => removeCertification(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Certification Name</label>
                        <input
                          type="text"
                          value={cert.certification_name}
                          onChange={(e) => {
                            const newCertifications = [...editForm.certifications];
                            newCertifications[index] = { ...cert, certification_name: e.target.value };
                            setEditForm({ ...editForm, certifications: newCertifications });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Issuing Organization</label>
                        <input
                          type="text"
                          value={cert.issuing_organization}
                          onChange={(e) => {
                            const newCertifications = [...editForm.certifications];
                            newCertifications[index] = { ...cert, issuing_organization: e.target.value };
                            setEditForm({ ...editForm, certifications: newCertifications });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
                        <input
                          type="date"
                          value={cert.issue_date || ''}
                          onChange={(e) => {
                            const newCertifications = [...editForm.certifications];
                            newCertifications[index] = { ...cert, issue_date: e.target.value };
                            setEditForm({ ...editForm, certifications: newCertifications });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                        <input
                          type="date"
                          value={cert.expiry_date || ''}
                          onChange={(e) => {
                            const newCertifications = [...editForm.certifications];
                            newCertifications[index] = { ...cert, expiry_date: e.target.value };
                            setEditForm({ ...editForm, certifications: newCertifications });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Credential ID</label>
                        <input
                          type="text"
                          value={cert.credential_id || ''}
                          onChange={(e) => {
                            const newCertifications = [...editForm.certifications];
                            newCertifications[index] = { ...cert, credential_id: e.target.value };
                            setEditForm({ ...editForm, certifications: newCertifications });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Credential URL</label>
                        <input
                          type="url"
                          value={cert.credential_url || ''}
                          onChange={(e) => {
                            const newCertifications = [...editForm.certifications];
                            newCertifications[index] = { ...cert, credential_url: e.target.value };
                            setEditForm({ ...editForm, certifications: newCertifications });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        value={cert.description || ''}
                        onChange={(e) => {
                          const newCertifications = [...editForm.certifications];
                          newCertifications[index] = { ...cert, description: e.target.value };
                          setEditForm({ ...editForm, certifications: newCertifications });
                        }}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Languages Tab */}
            {activeTab === 'languages' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Languages</h2>
                  <button
                    type="button"
                    onClick={addLanguage}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Add Language
                  </button>
                </div>

                {editForm.languages.map((lang, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Language #{index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => removeLanguage(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                        <input
                          type="text"
                          value={lang.language}
                          onChange={(e) => {
                            const newLanguages = [...editForm.languages];
                            newLanguages[index] = { ...lang, language: e.target.value };
                            setEditForm({ ...editForm, languages: newLanguages });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Proficiency Level</label>
                        <select
                          value={lang.proficiency_level}
                          onChange={(e) => {
                            const newLanguages = [...editForm.languages];
                            newLanguages[index] = { ...lang, proficiency_level: e.target.value };
                            setEditForm({ ...editForm, languages: newLanguages });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="beginner">Beginner</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                          <option value="native">Native</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={lang.is_native}
                          onChange={(e) => {
                            const newLanguages = [...editForm.languages];
                            newLanguages[index] = { ...lang, is_native: e.target.checked };
                            setEditForm({ ...editForm, languages: newLanguages });
                          }}
                          className="mr-2"
                        />
                        Native language
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Work Experience Tab */}
            {activeTab === 'experience' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Work Experience</h2>
                  <button
                    type="button"
                    onClick={addWorkExperience}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Add Experience
                  </button>
                </div>

                {editForm.workExperience.map((work, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Experience #{index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => removeWorkExperience(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                        <input
                          type="text"
                          value={work.company_name}
                          onChange={(e) => {
                            const newWork = [...editForm.workExperience];
                            newWork[index] = { ...work, company_name: e.target.value };
                            setEditForm({ ...editForm, workExperience: newWork });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                        <input
                          type="text"
                          value={work.position}
                          onChange={(e) => {
                            const newWork = [...editForm.workExperience];
                            newWork[index] = { ...work, position: e.target.value };
                            setEditForm({ ...editForm, workExperience: newWork });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                          type="text"
                          value={work.location || ''}
                          onChange={(e) => {
                            const newWork = [...editForm.workExperience];
                            newWork[index] = { ...work, location: e.target.value };
                            setEditForm({ ...editForm, workExperience: newWork });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input
                          type="date"
                          value={work.start_date || ''}
                          onChange={(e) => {
                            const newWork = [...editForm.workExperience];
                            newWork[index] = { ...work, start_date: e.target.value };
                            setEditForm({ ...editForm, workExperience: newWork });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                        <input
                          type="date"
                          value={work.end_date || ''}
                          onChange={(e) => {
                            const newWork = [...editForm.workExperience];
                            newWork[index] = { ...work, end_date: e.target.value };
                            setEditForm({ ...editForm, workExperience: newWork });
                          }}
                          disabled={work.is_current}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        />
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="flex items-center mb-4">
                        <input
                          type="checkbox"
                          checked={work.is_current}
                          onChange={(e) => {
                            const newWork = [...editForm.workExperience];
                            newWork[index] = { ...work, is_current: e.target.checked, end_date: e.target.checked ? '' : work.end_date };
                            setEditForm({ ...editForm, workExperience: newWork });
                          }}
                          className="mr-2"
                        />
                        Currently working here
                      </label>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Description</label>
                        <textarea
                          value={work.description || ''}
                          onChange={(e) => {
                            const newWork = [...editForm.workExperience];
                            newWork[index] = { ...work, description: e.target.value };
                            setEditForm({ ...editForm, workExperience: newWork });
                          }}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Continue to next section... */}

            {/* Profile Template Tab */}
            {activeTab === 'template' && (
              <div className="space-y-6">
                <TemplateSelector 
                  selectedTemplate={selectedTemplate}
                  onChange={(template) => {
                    setSelectedTemplate(template);
                    setEditForm({
                      ...editForm,
                      profileDisplayTemplate: template
                    });
                  }}
                />

                {/* Preview */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 overflow-auto">
                    <ProfileTemplate profile={editForm} template={selectedTemplate} />
                  </div>
                </div>
              </div>
            )}

            {/* Continue to next section... */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-4 mt-8">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save All Changes'}
              </button>
              <Link
                href="/student/dashboard"
                className="flex-1 bg-gray-300 text-gray-800 py-3 rounded-lg hover:bg-gray-400 transition font-semibold text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
        </div>
      </div>
    </div>
  );
}
