# AbroadSkills - Requirements & Architecture

## Project Overview
AbroadSkills is a multi-stakeholder platform that connects international students with educational institutions, embassies, and employers. The platform serves as a bridge to verify credentials, showcase skills, and facilitate career opportunities for students studying abroad.

---

## 4 Core Stakeholders

### 1. **Students**
Students studying abroad who wish to:
- Create verified profiles showcasing skills and accomplishments
- Demonstrate credentials from their host institutions
- Connect with potential employers
- Maintain records of their academic achievements
- Build a portfolio of international experience

**Key Features:**
- Profile creation and management
- Skill and accomplishment documentation
- Credential verification status display
- Employment history and references
- Academic transcripts/certificates
- Portfolio/project showcase

---

### 2. **Enrolled Schools**
Educational institutions that:
- Verify current students and alumni credentials
- Confirm student enrollment and graduation
- Manage institutional reputation and accreditation
- Provide certification of student achievements

**Key Features:**
- School admin dashboard
- Current student roster management
- Alumni database and records
- Credential issuance and verification
- Institutional profile and accreditation details
- Student verification workflows
- Achievement documentation approval

---

### 3. **Embassies**
Governmental bodies that:
- Track their citizens studying abroad
- Provide consular services and support
- Maintain diplomatic records
- Support citizens in educational pursuits

**Key Features:**
- Citizen database and tracking
- Service request management
- Consular services directory
- Document certification services
- Educational opportunity listings
- Alerts and notifications for citizens
- Diplomatic communication tools

---

### 4. **Potential Employers**
Organizations seeking talent that:
- Search and discover international students
- View verified student profiles
- Assess skills and accomplishments
- Review academic credentials
- Post job opportunities
- Connect with qualified candidates

**Key Features:**
- Student profile search and filtering
- Advanced job posting capabilities
- Verified credential viewing
- Applicant tracking system
- Employer profile and company information
- Interview scheduling
- Candidate matching based on skills

---

## Database Architecture

### Core Entities

#### Users
- `users` - Base user table with authentication
  - id, email, password_hash, role, created_at, updated_at
  - Roles: student, school_admin, embassy_official, employer, system_admin

#### Students
- `student_profiles` - Detailed student information
  - student_id, full_name, date_of_birth, nationality, passport_number
  - host_country, host_institution, field_of_study, enrollment_date, expected_graduation
  - bio, profile_photo_url, portfolio_url

- `student_skills` - Skills acquired
  - id, student_id, skill_name, proficiency_level, date_acquired

- `student_accomplishments` - Notable achievements
  - id, student_id, title, description, date, proof_document_url

- `student_credentials` - Academic records
  - id, student_id, school_id, credential_type, verification_status
  - document_url, verified_at, verified_by

#### Schools
- `schools` - Educational institutions
  - id, name, country, accreditation_number, logo_url, website

- `school_users` - School admin accounts
  - id, school_id, user_id, role (admin, staff)

- `school_enrollments` - Student enrollments
  - id, school_id, student_id, enrollment_status (current, alumni)
  - enrollment_date, graduation_date, degree_type

- `school_credentials` - Issued credentials
  - id, school_id, student_id, credential_type, issue_date
  - verification_token, verified

#### Embassies
- `embassies` - Embassy information
  - id, country_code, embassy_name, location, contact_info

- `embassy_users` - Embassy official accounts
  - id, embassy_id, user_id, role (official, admin)

- `citizen_tracking` - Embassy citizen records
  - id, embassy_id, user_id (student), citizenship_verified
  - verified_date, verification_document

- `embassy_services` - Available services
  - id, embassy_id, service_name, description, process_url

- `service_requests` - Citizen service requests
  - id, embassy_id, citizen_id, service_type, status, request_date

#### Employers
- `employer_profiles` - Company information
  - id, company_name, industry, company_size, website, logo_url, headquarters

- `employer_users` - Employer admin accounts
  - id, employer_id, user_id, role

- `job_postings` - Job opportunities
  - id, employer_id, title, description, required_skills, location, salary_range, posted_date

- `job_applications` - Student applications
  - id, job_posting_id, student_id, application_date, status

#### Verification & Trust
- `verifications` - Central verification records
  - id, entity_type, entity_id, verifier_id, verification_status, verified_at, notes

- `audit_logs` - System audit trail
  - id, user_id, action, entity_type, entity_id, timestamp, details

---

## How We're Meeting Requirements

### For Students ✓
| Requirement | Solution |
|---|---|
| Showcase skills obtained abroad | Student profiles with detailed skill documentation |
| Certification of studies | School verification system with credential issuance |
| Connect with employers | Employer search and application system |
| Portfolio management | Accomplishment tracking and portfolio section |

### For Schools ✓
| Requirement | Solution |
|---|---|
| Verify current students | School admin dashboard with enrollment management |
| Confirm alumni | Alumni database with verification workflows |
| Issue credentials | Credential issuance system with verification tokens |
| Manage reputation | Institutional profile with accreditation display |

### For Embassies ✓
| Requirement | Solution |
|---|---|
| Track citizens | Citizen tracking database linked to student records |
| Provide services | Embassy services directory and request management |
| Support students | Consular services and educational opportunity listings |
| Maintain records | Centralized citizen database with documentation |

### For Employers ✓
| Requirement | Solution |
|---|---|
| Discover students | Advanced search and filtering across student profiles |
| Verify credentials | Access to verified student accomplishments and education |
| View accomplishments | Portfolio and achievement documentation |
| Connect with talent | Job posting and application system |

---

## Security Considerations

1. **Role-Based Access Control (RBAC)** - Different dashboards and permissions for each user type
2. **Credential Verification** - Multi-step verification for academic credentials
3. **Document Management** - Secure storage and access to sensitive documents
4. **Audit Logging** - Complete audit trail for compliance
5. **Data Privacy** - GDPR compliant data handling, especially for citizens and personal info
6. **Authentication** - JWT tokens with role-based permissions

---

## Technology Stack

- **Frontend**: React with Next.js 15+ (TypeScript)
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **State Management**: React Context API / Zustand
- **API Documentation**: OpenAPI/Swagger
- **Testing**: Jest + React Testing Library
- **Deployment**: Vercel (frontend) + Cloud database

---

## User Flows

### Student Flow
1. Sign up → Profile creation → Skill documentation → School verification → Employer discovery

### School Flow
1. Admin sign up → Create institutional profile → Manage enrollments → Issue credentials → Verify students

### Embassy Flow
1. Official sign up → Access citizen database → Provide services → Issue consular documents

### Employer Flow
1. Sign up → Create employer profile → Post jobs → Search students → Review applications

---

## Next Steps
1. [ ] Create database schema and migrations
2. [ ] Set up authentication system (NextAuth.js)
3. [ ] Implement RBAC middleware
4. [ ] Build core user interfaces for each stakeholder
5. [ ] Create verification workflows
6. [ ] Implement document management system
7. [ ] Build search and filtering features
8. [ ] Deploy and scale
