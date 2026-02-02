# AbroadSkills - Stakeholder Requirements Matrix

## How We're Meeting Each Stakeholder's Needs

### 📍 Legend
✅ = Implemented  
🔄 = In Progress  
📋 = Planned  
🚀 = Future Enhancement

---

## 1. STUDENTS 👨‍🎓

### Core Needs
| Need | How We Meet It | Status | Component |
|------|---|--------|-----------|
| Create verified profile | Student profile creation module with guided setup | ✅ | `src/app/student/profile` |
| Showcase international education | Detailed profile fields: host country, institution, field of study, dates | ✅ | `student_profiles` table |
| Document skills acquired | Skill documentation system with proficiency levels | ✅ | `student_skills` table |
| Display accomplishments | Achievement showcase with proof documents | ✅ | `student_accomplishments` table |
| Get credentials verified | School verification workflow integration | ✅ | `student_credentials` table |
| Connect with employers | Job search and application system | ✅ | `src/app/student/jobs` |
| Build professional portfolio | Portfolio URL and achievement documentation | ✅ | `student_profiles.portfolio_url` |
| Track application status | Application tracking dashboard | 🔄 | `job_applications` table |
| Get recommendations | Skill-based job matching algorithm | 📋 | Future feature |
| Network with peers | Student community features | 📋 | Future feature |

### Student Dashboard Features
```
/student/dashboard
├── Profile Management
│   ├── Personal Information
│   ├── Education Details
│   └── Photo & Portfolio
├── Skills & Accomplishments
│   ├── Add/Edit Skills
│   ├── Proficiency Levels
│   └── Achievement Documentation
├── Credentials
│   ├── Verification Status
│   ├── Linked Schools
│   └── Verified Badges
├── Job Search
│   ├── Advanced Filters
│   ├── Skill Matching
│   └── Saved Positions
├── Applications
│   ├── Application History
│   ├── Status Tracking
│   └── Interview Schedule
└── Settings
    ├── Visibility Controls
    ├── Notification Preferences
    └── Profile Privacy
```

---

## 2. EDUCATIONAL INSTITUTIONS 🏫

### Core Needs
| Need | How We Meet It | Status | Component |
|------|---|--------|-----------|
| Verify current students | School enrollment verification system | ✅ | `school_enrollments` table |
| Manage alumni records | Alumni database with status tracking | ✅ | `school_enrollments` (alumni status) |
| Issue credentials | Credential issuance with verification tokens | ✅ | `school_credentials` table |
| Verify student achievements | Credential verification workflow | ✅ | API endpoints |
| Maintain accreditation info | School profile with accreditation details | ✅ | `schools` table |
| Manage multiple users | School admin and staff roles | ✅ | `school_users` table |
| Track credential requests | Credential management dashboard | 🔄 | `src/app/school/dashboard` |
| Generate reports | School performance and student statistics | 📋 | Future feature |
| Bulk verify students | Batch verification workflows | 📋 | Future feature |
| Integration with student records | Direct linking of school data | ✅ | Foreign key relationships |

### School Admin Dashboard Features
```
/school/dashboard
├── Institutional Profile
│   ├── School Information
│   ├── Accreditation Status
│   └── Logo & Branding
├── Student Management
│   ├── Current Student Roster
│   ├── Alumni Database
│   └── Quick Search
├── Enrollment Verification
│   ├── Verify Current Students
│   ├── Confirm Degrees
│   └── Issue Credentials
├── Credential Issuance
│   ├── Generate Certificates
│   ├── Verification Tokens
│   └── Issuance History
├── Staff Management
│   ├── Admin Accounts
│   ├── Permissions
│   └── Activity Logs
├── Reports & Analytics
│   ├── Student Statistics
│   ├── Verification Reports
│   └── Export Data
└── Settings
    ├── School Settings
    ├── Verification Workflows
    └── Integration Options
```

---

## 3. EMBASSIES 🏛️

### Core Needs
| Need | How We Meet It | Status | Component |
|------|---|--------|-----------|
| Track citizens studying abroad | Citizen tracking database linked to students | ✅ | `citizen_tracking` table |
| Verify citizenship | Citizenship verification workflow | ✅ | Verification system |
| Provide service catalog | Embassy services directory | ✅ | `embassy_services` table |
| Manage service requests | Service request tracking system | ✅ | `service_requests` table |
| Issue consular documents | Document issuance capability | 🔄 | API endpoints |
| Communicate with citizens | Notification system | 📋 | Future feature |
| Track student locations | Geo-tracking of citizens | 📋 | Future enhancement |
| Provide educational info | Educational opportunities listing | 📋 | Future feature |
| Generate reports | Embassy activity reports | 📋 | Future feature |
| Manage multiple officials | Role-based access control | ✅ | `embassy_users` table |

### Embassy Portal Features
```
/embassy/dashboard
├── Citizen Management
│   ├── Citizen Search
│   ├── Verification Status
│   ├── Enrollment Confirmation
│   └── Bulk Import
├── Services
│   ├── Service Catalog
│   ├── Request Processing
│   ├── Service Analytics
│   └── Document Generation
├── Communications
│   ├── Alerts & Notifications
│   ├── Broadcast Messages
│   └── Individual Messages
├── Reports
│   ├── Citizen Statistics
│   ├── Service Usage
│   └── Verification Reports
├── Official Management
│   ├── Staff Accounts
│   ├── Access Levels
│   └── Activity Audit
└── Settings
    ├── Embassy Information
    ├── Service Configuration
    └── Integration Settings
```

---

## 4. EMPLOYERS 💼

### Core Needs
| Need | How We Meet It | Status | Component |
|------|---|--------|-----------|
| Discover international students | Student search and filtering system | ✅ | `src/app/employer/search` |
| View verified credentials | Credential verification display | ✅ | Student profile viewing |
| See student accomplishments | Achievement portfolio showcase | ✅ | Student profiles |
| Search by skills | Skill-based filtering | ✅ | Database queries with filters |
| Post job opportunities | Job posting management | ✅ | `job_postings` table |
| Track applications | Applicant tracking system | ✅ | `job_applications` table |
| Contact candidates | Direct messaging system | 🔄 | API endpoints |
| Schedule interviews | Interview scheduling tool | 📋 | Future feature |
| Build company profile | Employer profile management | ✅ | `employer_profiles` table |
| View candidate insights | Analytics on applicants | 📋 | Future feature |

### Employer Dashboard Features
```
/employer/dashboard
├── Company Profile
│   ├── Company Information
│   ├── Logo & Branding
│   └── Team Members
├── Job Postings
│   ├── Create Job Posts
│   ├── Manage Active Posts
│   ├── Closed Positions
│   └── Post Analytics
├── Student Search
│   ├── Advanced Filters
│   ├── Skill-Based Search
│   ├── Location Filters
│   └── Saved Searches
├── Applications
│   ├── Application Queue
│   ├── Review Candidates
│   ├── Application Status
│   └── Bulk Actions
├── Communications
│   ├── Message Candidates
│   ├── Interview Requests
│   ├── Offer Management
│   └── Follow-ups
├── Analytics
│   ├── Post Performance
│   ├── Application Metrics
│   └── Hiring Reports
└── Settings
    ├── Company Settings
    ├── Team Permissions
    └── Notification Preferences
```

---

## Database Implementation Matrix

| Entity | Table Name | Stakeholder Priority | Status |
|--------|-----------|---------------------|--------|
| Users | `users` | All | ✅ Complete |
| Student Profile | `student_profiles` | Students | ✅ Complete |
| Student Skills | `student_skills` | Students, Employers | ✅ Complete |
| Student Accomplishments | `student_accomplishments` | Students, Employers | ✅ Complete |
| Student Credentials | `student_credentials` | Students, Schools | ✅ Complete |
| Schools | `schools` | Schools | ✅ Complete |
| School Users | `school_users` | Schools | ✅ Complete |
| School Enrollments | `school_enrollments` | Schools, Students | ✅ Complete |
| School Credentials | `school_credentials` | Schools, Students | ✅ Complete |
| Embassies | `embassies` | Embassies | ✅ Complete |
| Embassy Users | `embassy_users` | Embassies | ✅ Complete |
| Citizen Tracking | `citizen_tracking` | Embassies, Students | ✅ Complete |
| Embassy Services | `embassy_services` | Embassies | ✅ Complete |
| Service Requests | `service_requests` | Embassies, Students | ✅ Complete |
| Employer Profiles | `employer_profiles` | Employers | ✅ Complete |
| Employer Users | `employer_users` | Employers | ✅ Complete |
| Job Postings | `job_postings` | Employers, Students | ✅ Complete |
| Job Applications | `job_applications` | Employers, Students | ✅ Complete |
| Verifications | `verifications` | All | ✅ Complete |
| Audit Logs | `audit_logs` | All | ✅ Complete |

---

## API Endpoints Overview

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
GET    /api/auth/session
```

### Students
```
GET    /api/students/:id
POST   /api/students/:id
PUT    /api/students/:id
GET    /api/students/:id/skills
POST   /api/students/:id/skills
GET    /api/students/:id/accomplishments
POST   /api/students/:id/accomplishments
GET    /api/students/:id/credentials
```

### Schools
```
GET    /api/schools/:id
POST   /api/schools/:id/verify
GET    /api/schools/:id/students
POST   /api/schools/:id/credentials
GET    /api/schools/:id/credentials
```

### Embassies
```
GET    /api/embassies/:id/citizens
POST   /api/embassies/:id/citizens/verify
GET    /api/embassies/:id/services
POST   /api/embassies/:id/services/requests
GET    /api/embassies/:id/services/requests
```

### Employers
```
GET    /api/employers/search/students
GET    /api/students/:id/profile (employers)
GET    /api/jobs
POST   /api/jobs
GET    /api/jobs/:id/applications
POST   /api/jobs/:id/apply
```

---

## Security & Privacy Considerations

### Role-Based Access Control
- Students: Can only view/edit own profile
- School Admins: Can verify and manage school data
- Embassy Officials: Can only access citizen data linked to their embassy
- Employers: Can search students and post jobs
- System Admins: Full platform access

### Data Privacy
- GDPR-compliant data handling
- Encryption of sensitive documents
- Audit trail for all modifications
- Consent management for data sharing
- Data retention policies

### Verification Process
- Multi-step credential verification
- Verification tokens for authenticity
- Audit logging of all verifications
- Role-based verification authority

---

## Implementation Roadmap

### Phase 1 (Current) ✅
- Database schema setup
- User authentication system
- Core profile management for all roles
- Basic CRUD operations

### Phase 2 🔄
- Credential verification workflows
- Job posting and application system
- Search and filtering features
- Dashboard layouts

### Phase 3 📋
- Advanced analytics and reporting
- Messaging and communication
- Interview scheduling
- Batch operations

### Phase 4 📋
- Mobile app development
- AI-powered job matching
- Integration with external services
- Community features

---

**Document Last Updated:** January 21, 2026
