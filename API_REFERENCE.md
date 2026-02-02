# GraduateGlobal API Reference

## Overview

REST API endpoints organized by stakeholder and feature area. All endpoints use JSON.

---

## Authentication Endpoints

```
POST   /api/auth/register              Register new user
POST   /api/auth/login                 User login
POST   /api/auth/logout                User logout
POST   /api/auth/refresh               Refresh authentication token
GET    /api/auth/session               Get current session info
POST   /api/auth/verify-email          Verify email address
POST   /api/auth/forgot-password       Initiate password reset
POST   /api/auth/reset-password        Reset password with token
```

### Example: Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "secure_password",
  "role": "student"
}
```

---

## Student Endpoints

### Profile Management
```
GET    /api/students/:id               Get student profile
POST   /api/students                   Create student profile
PUT    /api/students/:id               Update student profile
DELETE /api/students/:id               Delete profile
GET    /api/students/:id/full          Get complete profile with all data
```

### Skills
```
GET    /api/students/:id/skills        List all skills
POST   /api/students/:id/skills        Add new skill
PUT    /api/students/:id/skills/:skillId      Update skill
DELETE /api/students/:id/skills/:skillId      Remove skill
```

### Accomplishments
```
GET    /api/students/:id/accomplishments      List accomplishments
POST   /api/students/:id/accomplishments      Add accomplishment
PUT    /api/students/:id/accomplishments/:achievementId     Update
DELETE /api/students/:id/accomplishments/:achievementId     Remove
```

### Credentials
```
GET    /api/students/:id/credentials   List all credentials
POST   /api/students/:id/credentials   Request credential verification
GET    /api/students/:id/credentials/:credentialId    Get details
PUT    /api/students/:id/credentials/:credentialId    Update status
```

### Job Applications
```
GET    /api/students/:id/applications  Get student's applications
POST   /api/jobs/:jobId/apply          Apply for job
GET    /api/students/:id/applications/:appId    Get application details
DELETE /api/students/:id/applications/:appId    Withdraw application
```

---

## School Endpoints

### School Management
```
GET    /api/schools/:id                Get school profile
POST   /api/schools                    Create school profile
PUT    /api/schools/:id                Update school info
DELETE /api/schools/:id                Delete school
GET    /api/schools/:id/profile        Get public profile
```

### Student Management
```
GET    /api/schools/:id/students       List all school students
GET    /api/schools/:id/students?status=current    Current students
GET    /api/schools/:id/students?status=alumni     Alumni
POST   /api/schools/:id/students/:studentId/verify    Verify enrollment
```

### Credential Issuance
```
GET    /api/schools/:id/credentials    List issued credentials
POST   /api/schools/:id/credentials    Issue new credential
GET    /api/schools/:id/credentials/:credentialId     Get credential
PUT    /api/schools/:id/credentials/:credentialId     Update credential
POST   /api/schools/:id/credentials/:credentialId/verify    Verify
DELETE /api/schools/:id/credentials/:credentialId     Revoke
```

### Admin Functions
```
POST   /api/schools/:id/users          Add admin/staff user
GET    /api/schools/:id/users          List admin users
DELETE /api/schools/:id/users/:userId  Remove user
GET    /api/schools/:id/analytics      Get school statistics
```

---

## Embassy Endpoints

### Citizen Management
```
GET    /api/embassies/:id/citizens     List all citizens
POST   /api/embassies/:id/citizens     Add citizen record
GET    /api/embassies/:id/citizens/:citizenId      Get citizen info
PUT    /api/embassies/:id/citizens/:citizenId      Update citizen
DELETE /api/embassies/:id/citizens/:citizenId      Remove citizen
POST   /api/embassies/:id/citizens/:citizenId/verify      Verify citizen
```

### Services
```
GET    /api/embassies/:id/services     List available services
POST   /api/embassies/:id/services     Create new service
GET    /api/embassies/:id/services/:serviceId      Get service details
PUT    /api/embassies/:id/services/:serviceId      Update service
DELETE /api/embassies/:id/services/:serviceId      Remove service
```

### Service Requests
```
GET    /api/embassies/:id/requests     List all requests
POST   /api/citizens/requests          Create service request
GET    /api/embassies/:id/requests/:requestId      Get request details
PUT    /api/embassies/:id/requests/:requestId      Update request status
DELETE /api/embassies/:id/requests/:requestId      Cancel request
```

### Communications
```
POST   /api/embassies/:id/notify       Send notification to citizens
POST   /api/embassies/:id/broadcast    Broadcast message
GET    /api/embassies/:id/messages     Get message history
```

---

## Employer Endpoints

### Employer Profile
```
GET    /api/employers/:id              Get employer profile
POST   /api/employers                  Create employer account
PUT    /api/employers/:id              Update employer info
DELETE /api/employers/:id              Delete employer account
GET    /api/employers/:id/public       Get public profile
```

### Job Postings
```
GET    /api/jobs                       List all job postings
POST   /api/jobs                       Create job posting
GET    /api/jobs/:id                   Get job details
PUT    /api/jobs/:id                   Update job posting
DELETE /api/jobs/:id                   Close/delete posting
GET    /api/employers/:id/jobs         List employer's jobs
GET    /api/jobs?status=open           Filter by status
```

### Job Search
```
GET    /api/students/search?skills=python,react    Search by skills
GET    /api/students/search?location=USA           Search by location
GET    /api/students/search?field=Engineering      Search by field
POST   /api/students/search                        Advanced search
```

### Applications
```
GET    /api/jobs/:id/applications      List job applications
GET    /api/employers/:id/applications List employer's applications
GET    /api/applications/:id           Get application details
PUT    /api/applications/:id/status    Update application status
POST   /api/applications/:id/interview Request interview
POST   /api/applications/:id/offer     Send offer
```

---

## General Endpoints

### Verification
```
GET    /api/verifications/:id          Get verification status
POST   /api/verifications              Submit for verification
PUT    /api/verifications/:id          Update verification
GET    /api/verifications?type=credential    Filter by type
```

### Search (Multi-User)
```
GET    /api/search?q=keyword           Global search
GET    /api/search/users?role=student  Search by role
GET    /api/search/profiles            Search profiles
GET    /api/search/jobs                Search jobs
```

### Audit & Analytics
```
GET    /api/audit-logs                 Get audit logs (admin only)
GET    /api/analytics/users            User statistics
GET    /api/analytics/jobs             Job posting stats
GET    /api/analytics/applications     Application analytics
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    ...
  },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {}
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 204 | No Content - Deleted successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Server Error - Internal error |

---

## Authentication

All endpoints (except `/api/auth/*`) require authentication:

```bash
Authorization: Bearer <token>
```

### Token Refresh
If token expires, use:
```bash
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "old_refresh_token"
}
```

---

## Rate Limiting

- **Standard Tier**: 100 requests/minute
- **Premium Tier**: 1000 requests/minute
- Headers include:
  - `X-RateLimit-Limit`
  - `X-RateLimit-Remaining`
  - `X-RateLimit-Reset`

---

## Pagination

List endpoints support pagination:

```bash
GET /api/students?page=1&limit=20&sort=createdAt&order=desc
```

Response includes:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

---

## Filtering

Support query parameters for filtering:

```bash
GET /api/students?status=active&role=student&country=USA

GET /api/jobs?salary_min=50000&salary_max=120000&location=USA
```

---

## Bulk Operations

Some endpoints support bulk operations:

```bash
POST /api/schools/:id/students/bulk-verify
Content-Type: application/json

{
  "studentIds": ["id1", "id2", "id3"],
  "action": "verify"
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| INVALID_EMAIL | Email format invalid |
| EMAIL_EXISTS | Email already registered |
| INVALID_PASSWORD | Password doesn't meet requirements |
| UNAUTHORIZED | Invalid credentials |
| TOKEN_EXPIRED | Authentication token expired |
| FORBIDDEN | User lacks permission |
| NOT_FOUND | Resource not found |
| VALIDATION_ERROR | Input validation failed |
| DATABASE_ERROR | Database operation failed |

---

## Example: Complete Flow

### 1. Student Registration
```bash
POST /api/auth/register
{
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "student"
}
```

### 2. Create Profile
```bash
POST /api/students
Authorization: Bearer <token>
{
  "fullName": "John Doe",
  "nationality": "USA",
  "hostCountry": "UK",
  "hostInstitution": "Oxford University",
  "fieldOfStudy": "Computer Science"
}
```

### 3. Add Skills
```bash
POST /api/students/{id}/skills
Authorization: Bearer <token>
{
  "skillName": "Python",
  "proficiencyLevel": "advanced",
  "dateAcquired": "2024-06-01"
}
```

### 4. Apply for Job
```bash
POST /api/jobs/{jobId}/apply
Authorization: Bearer <token>
{
  "coverLetter": "I am interested in this position..."
}
```

---

## Webhooks (Future)

Embassies and employers can subscribe to webhooks:

```bash
POST /api/webhooks/subscribe
{
  "event": "application_received",
  "url": "https://your-domain.com/webhook"
}
```

Events:
- `application_received`
- `credential_verified`
- `service_request_created`
- `job_closed`
- `user_registered`

---

## API Documentation

Interactive API documentation available at:
- Swagger UI: `/api/docs` (when deployed)
- OpenAPI spec: `/api/openapi.json`

---

**API Version:** v1.0  
**Last Updated:** January 21, 2026
