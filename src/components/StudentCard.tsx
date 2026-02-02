'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MessagingModal } from './MessagingModal';
import { useAuth } from '@/hooks/useAuth';
import { deduplicateSkills, getProficiencyColor } from '@/lib/utils/skills';

interface Skill {
  id: string;
  skillName: string;
  proficiencyLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  dateAcquired: string;
}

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
  skills: Skill[];
  category: string;
}

interface StudentCardProps {
  student: Student;
}

export function StudentCard({ student }: StudentCardProps) {
  const { user, isLoading } = useAuth();
  const [isMessagingOpen, setIsMessagingOpen] = useState(false);
  
  // Determine the correct ID to use for the profile link
  // The API returns 'id' as the user_id and 'profileId' as the student_profile_id
  // The View Profile page expects the user_id because it looks up the user first
  const profileLink = `/students/${student.id}/profile`;

  // Deduplicate skills
  const deduplicatedSkills = useMemo(() => {
    return deduplicateSkills(student.skills || []);
  }, [student.skills]);

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case 'Technology':
        return 'bg-purple-100 text-purple-800';
      case 'Business & Economics':
        return 'bg-amber-100 text-amber-800';
      case 'Finance & Economics':
        return 'bg-green-100 text-green-800';
      case 'Engineering':
        return 'bg-orange-100 text-orange-800';
      case 'Natural Sciences':
        return 'bg-cyan-100 text-cyan-800';
      case 'Healthcare':
        return 'bg-pink-100 text-pink-800';
      case 'Law':
        return 'bg-indigo-100 text-indigo-800';
      case 'Arts & Design':
        return 'bg-rose-100 text-rose-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      {/* Header with category badge */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white">{student.fullName}</h3>
          <p className="text-blue-100 text-sm">{student.hostInstitution}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-2 ${getCategoryBadgeColor(student.category)}`}>
          {student.category}
        </span>
      </div>

      {/* Body content */}
      <div className="px-6 py-4">
        {/* Field of Study */}
        <div className="mb-3">
          <p className="text-sm text-gray-600 font-medium">Field of Study</p>
          <p className="text-gray-900 font-medium">{student.fieldOfStudy}</p>
        </div>

        {/* Location Info */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div>
            <p className="text-gray-600 font-medium">Host Country</p>
            <p className="text-gray-900">{student.hostCountry}</p>
          </div>
          <div>
            <p className="text-gray-600 font-medium">Nationality</p>
            <p className="text-gray-900">{student.nationality}</p>
          </div>
        </div>

        {/* Bio */}
        {student.bio && (
          <div className="mb-4">
            <p className="text-gray-700 text-sm italic">{student.bio}</p>
          </div>
        )}

        {/* Skills Section */}
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-900 mb-2">Skills ({deduplicatedSkills.length})</p>
          {deduplicatedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {deduplicatedSkills.slice(0, 5).map((skill, idx) => (
                <span
                  key={`${skill.skillName}-${idx}`}
                  title={skill.proficiencyLevel}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getProficiencyColor(skill.proficiencyLevel)}`}
                >
                  {skill.skillName}
                </span>
              ))}
              {deduplicatedSkills.length > 5 && (
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700">
                  +{deduplicatedSkills.length - 5} more
                </span>
              )}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No skills listed yet</p>
          )}
        </div>

        {/* Graduation Date */}
        <div className="text-sm text-gray-600 mb-4">
          <span className="font-medium">Expected Graduation:</span>{' '}
          {new Date(student.expectedGraduation).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
          })}
        </div>

        {/* Contact Information */}
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <p className="text-sm font-semibold text-gray-900 mb-2">Contact Information</p>
          <div className="space-y-2 text-sm">
            {student.phoneNumber && (
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">📞</span>
                <a href={`tel:${student.phoneNumber}`} className="text-blue-600 hover:underline">
                  {student.phoneNumber}
                </a>
              </div>
            )}
            {student.email && (
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">✉️</span>
                <a href={`mailto:${student.email}`} className="text-blue-600 hover:underline">
                  {student.email}
                </a>
              </div>
            )}
            {(student.twitterUrl || student.linkedinUrl || student.githubUrl || student.instagramUrl) && (
              <div className="flex gap-2 mt-2">
                {student.twitterUrl && (
                  <a
                    href={student.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Twitter"
                    className="text-blue-400 hover:text-blue-600"
                  >
                    𝕏
                  </a>
                )}
                {student.linkedinUrl && (
                  <a
                    href={student.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn"
                    className="text-blue-700 hover:text-blue-900"
                  >
                    in
                  </a>
                )}
                {student.githubUrl && (
                  <a
                    href={student.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    className="text-gray-800 hover:text-gray-950"
                  >
                    ⚫
                  </a>
                )}
                {student.instagramUrl && (
                  <a
                    href={student.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                    className="text-pink-600 hover:text-pink-800"
                  >
                    📷
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="flex gap-2">
          {student.portfolioUrl && (
            <a
              href={student.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-center text-sm font-medium transition"
            >
              Portfolio
            </a>
          )}
          <Link
            href={profileLink}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded text-center text-sm font-medium transition"
          >
            View Profile
          </Link>
          {!isLoading && user && user.id !== student.id && (
            <button
              onClick={() => setIsMessagingOpen(true)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded text-center text-sm font-medium transition"
            >
              Connect
            </button>
          )}
        </div>

        {/* Messaging Modal */}
        <MessagingModal
          isOpen={isMessagingOpen}
          onClose={() => setIsMessagingOpen(false)}
          studentId={student.id}
          studentName={student.fullName}
          currentUserId={user?.id || ''}
        />
      </div>
    </div>
  );
}
