// User Roles
export enum UserRole {
  STUDENT = 'student',
  SCHOOL_ADMIN = 'school_admin',
  EMBASSY_OFFICIAL = 'embassy_official',
  EMPLOYER = 'employer',
  SYSTEM_ADMIN = 'system_admin',
}

// Authentication
export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthSession {
  user: User;
  token: string;
}

// Student
export interface StudentProfile {
  id: string;
  userId: string;
  fullName: string;
  dateOfBirth: Date;
  nationality: string;
  passportNumber: string;
  hostCountry: string;
  hostInstitution: string;
  fieldOfStudy: string;
  enrollmentDate: Date;
  expectedGraduation: Date;
  bio: string;
  profilePhotoUrl?: string;
  portfolioUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface StudentSkill {
  id: string;
  studentId: string;
  skillName: string;
  proficiencyLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  dateAcquired: Date;
}

export interface StudentAccomplishment {
  id: string;
  studentId: string;
  title: string;
  description: string;
  date: Date;
  proofDocumentUrl?: string;
}

export interface StudentCredential {
  id: string;
  studentId: string;
  schoolId: string;
  credentialType: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  documentUrl: string;
  verifiedAt?: Date;
  verifiedBy?: string;
}

// School
export interface School {
  id: string;
  name: string;
  country: string;
  accreditationNumber: string;
  logoUrl?: string;
  website?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SchoolEnrollment {
  id: string;
  schoolId: string;
  studentId: string;
  enrollmentStatus: 'current' | 'alumni';
  enrollmentDate: Date;
  graduationDate?: Date;
  degreeType: string;
}

export interface SchoolCredential {
  id: string;
  schoolId: string;
  studentId: string;
  credentialType: string;
  issueDate: Date;
  verificationToken: string;
  verified: boolean;
}

// Embassy
export interface Embassy {
  id: string;
  representedCountry: string; // The country this embassy represents (e.g., 'Zimbabwe', 'China')
  hostCountry: string; // The country where this embassy is located
  countryCode: string; // ISO country code for the represented country
  embassyName: string;
  location: string; // Specific city/address within host country
  contactInfo: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CitizenTracking {
  id: string;
  embassyId: string;
  userId: string;
  citizenshipVerified: boolean;
  verifiedDate?: Date;
  verificationDocument?: string;
}

export interface EmbassyService {
  id: string;
  embassyId: string;
  serviceName: string;
  description: string;
  processUrl?: string;
}

export interface ServiceRequest {
  id: string;
  embassyId: string;
  citizenId: string;
  serviceType: string;
  status: 'pending' | 'in_progress' | 'completed' | 'rejected';
  requestDate: Date;
  completedDate?: Date;
}

// Employer
export interface EmployerProfile {
  id: string;
  userId: string;
  companyName: string;
  industry: string;
  companySize: string;
  website?: string;
  logoUrl?: string;
  headquarters?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobPosting {
  id: string;
  employerId: string;
  title: string;
  description: string;
  requiredSkills: string[];
  location: string;
  salaryRange?: string;
  postedDate: Date;
  closingDate?: Date;
  status: 'open' | 'closed' | 'filled';
}

export interface JobApplication {
  id: string;
  jobPostingId: string;
  studentId: string;
  applicationDate: Date;
  status: 'applied' | 'under_review' | 'accepted' | 'rejected';
  coverLetter?: string;
}

// Verification
export interface Verification {
  id: string;
  entityType: string;
  entityId: string;
  verifierId: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  verifiedAt?: Date;
  notes?: string;
}

// Audit Log
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: Date;
  details?: Record<string, any>;
}
