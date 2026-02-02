# AbroadSkills 🌍

A comprehensive multi-stakeholder platform connecting international students, educational institutions, embassies, and employers in a unified ecosystem for credential verification, skill showcase, and career advancement.

## 📋 Table of Contents
- [Overview](#overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Architecture](#architecture)
- [Stakeholders](#stakeholders)
- [Development](#development)
- [Deployment](#deployment)

## Overview

AbroadSkills serves four distinct user groups:

1. **Students** - Showcase skills and accomplishments from their international studies
2. **Educational Institutions** - Verify student credentials and manage alumni
3. **Embassies** - Track citizens and provide consular services
4. **Employers** - Discover verified international talent and post opportunities

Each stakeholder has tailored dashboards, features, and workflows designed specifically for their needs.

## Project Structure

```
abroadskills/
├── src/
│   ├── app/
│   │   ├── student/           # Student portal & features
│   │   ├── school/            # School admin dashboard
│   │   ├── embassy/           # Embassy portal
│   │   ├── employer/          # Employer dashboard
│   │   ├── api/               # API routes
│   │   └── auth/              # Authentication pages
│   ├── components/            # Reusable React components
│   ├── lib/
│   │   ├── auth/              # Authentication utilities
│   │   ├── db/                # Database utilities
│   │   └── utils/             # Helper functions
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript type definitions
│   └── styles/                # Global styles
├── database/                  # Database migrations & schemas
├── public/                    # Static assets
├── REQUIREMENTS.md            # Detailed requirements document
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL (for production)
- Git

### Installation

1. **Navigate to the project:**
   ```bash
   cd abroadskills
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/abroadskills
   NEXTAUTH_SECRET=your_secret_key_here
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

### Technology Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 15+ with React & TypeScript |
| **Styling** | Tailwind CSS |
| **Backend** | Next.js API Routes |
| **Database** | PostgreSQL |
| **Authentication** | NextAuth.js |
| **State Management** | React Context API / Zustand |
| **Testing** | Jest + React Testing Library |
| **Deployment** | Vercel (Frontend) + Cloud Database |

### Database Schema

The database consists of 6 main domains:

#### 1. **Authentication Domain**
- `users` - User accounts and roles
- `sessions` - Active sessions

#### 2. **Student Domain**
- `student_profiles` - Student profile information
- `student_skills` - Skills and competencies
- `student_accomplishments` - Achievements and projects
- `student_credentials` - Academic credentials

#### 3. **School Domain**
- `schools` - Educational institutions
- `school_users` - School administrators
- `school_enrollments` - Student enrollments/alumni
- `school_credentials` - Issued credentials

#### 4. **Embassy Domain**
- `embassies` - Embassy information
- `embassy_users` - Embassy officials
- `citizen_tracking` - Citizen records
- `embassy_services` - Available services
- `service_requests` - Service requests from citizens

#### 5. **Employer Domain**
- `employer_profiles` - Company information
- `employer_users` - Employer administrators
- `job_postings` - Job opportunities
- `job_applications` - Student applications

#### 6. **Support Domain**
- `verifications` - Verification records
- `audit_logs` - System audit trail

## Stakeholders

### 👨‍🎓 Students

**Features:**
- Personal profile with international education details
- Skill documentation and proficiency tracking
- Achievement and accomplishment showcase
- Credential verification status tracking
- Job search and application dashboard
- Portfolio management
- Professional network

**Access at:** `/student/dashboard`

### 🏫 Educational Institutions

**Features:**
- Institutional profile and accreditation management
- Current student roster management
- Alumni database
- Credential issuance and verification
- Student verification workflows
- Institutional dashboard with analytics

**Access at:** `/school/dashboard`

### 🏛️ Embassies

**Features:**
- Citizen tracking and records
- Service catalog and management
- Service request tracking
- Consular document services
- Embassy resources directory
- Citizen communication tools

**Access at:** `/embassy/dashboard`

### 💼 Employers

**Features:**
- Employer profile creation
- Job posting management
- Student search and filtering
- Advanced candidate discovery
- Application tracking
- Verified credential review
- Interview scheduling
- Candidate insights

**Access at:** `/employer/dashboard`

## Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint

# Format code
npm run format

# Run tests
npm run test
```

### Creating New Pages

1. **For a student feature:**
   ```bash
   # Create file: src/app/student/[feature]/page.tsx
   ```

2. **For a school feature:**
   ```bash
   # Create file: src/app/school/[feature]/page.tsx
   ```

### API Routes

All API routes follow REST conventions:
- Authentication: `/api/auth/*`
- Students: `/api/students/*`
- Schools: `/api/schools/*`
- Embassies: `/api/embassies/*`
- Employers: `/api/employers/*`

### Type Safety

All components and pages are TypeScript-first. Import types from `@/types`:

```typescript
import { StudentProfile, UserRole } from '@/types';

interface Props {
  student: StudentProfile;
}

export default function StudentCard({ student }: Props) {
  return <div>{student.fullName}</div>;
}
```

## Deployment

### Deploying to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

## Security

- All credentials are verified before display
- Role-based access control (RBAC) enforced
- GDPR-compliant data handling
- Complete audit logging
- Secure document storage
- JWT authentication with refresh tokens

## Documentation

Detailed requirements and stakeholder needs are documented in [REQUIREMENTS.md](./REQUIREMENTS.md).

## License

Proprietary - AbroadSkills Platform

---

**Last Updated:** January 2026
