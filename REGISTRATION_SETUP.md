# Registration & Email Verification Setup

## Overview
The registration system allows employers, schools, and embassies to create accounts with email verification.

## Features Implemented

### 1. **Role-Based Registration**
- Users select their role during registration:
  - Employers (💼)
  - Schools/Universities (🏫)
  - Embassies (🏛️)

### 2. **Three-Step Registration Flow**
1. **Role Selection** - User chooses their organization type
2. **Registration Form** - Enter organization details, email, and password
3. **Email Verification** - Enter 6-digit code sent to email

### 3. **Email Verification**
- Verification code generated and sent to user's email
- Code expires in 24 hours
- User enters code to verify email
- Account only becomes active after email verification

## Database Setup

Run the migration script to create necessary tables:

```bash
node scripts/migrate-add-registration.js
```

This creates the following tables:
- `email_verifications` - Stores verification codes
- `school_details` - School organization details
- `employer_details` - Employer/company details  
- `embassy_details` - Embassy details

## Email Configuration

Add the following environment variables to your `.env.local`:

```env
# Email Service Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@graduateglobal.com
```

### For Gmail:
1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password at: https://myaccount.google.com/apppasswords
3. Use the generated password in `EMAIL_PASSWORD`

### For Other Email Services:
- **SendGrid**: Set `EMAIL_HOST=smtp.sendgrid.net`, `EMAIL_PORT=587`
- **AWS SES**: Set `EMAIL_HOST=email-smtp.region.amazonaws.com`
- **Mailgun**: Set `EMAIL_HOST=smtp.mailgun.org`

## API Endpoints

### 1. POST `/api/auth/register`
Register a new organization user.

**Request:**
```json
{
  "email": "admin@company.com",
  "password": "SecurePassword123",
  "organizationName": "Acme Corp",
  "role": "employer"
}
```

**Response:**
```json
{
  "message": "Registration successful. Check your email for verification code.",
  "userId": "uuid-here"
}
```

### 2. POST `/api/auth/verify-email`
Verify email with verification code.

**Request:**
```json
{
  "email": "admin@company.com",
  "code": "123456"
}
```

**Response:**
```json
{
  "message": "Email verified successfully"
}
```

## User Flow

### Registration Flow:
1. User clicks "Register here" on login page
2. Selects their organization role
3. Fills in organization name, email, password
4. System sends verification code to email
5. User enters code to verify email
6. Account is activated and ready to use
7. User can login with their credentials

### After Registration:
- User is marked as `is_verified = true` in database
- Can login to their dashboard
- Organization details are saved based on role

## Security Features

✅ **Password Hashing** - Bcrypt with salt rounds
✅ **Email Verification** - 6-digit code expires in 24 hours
✅ **Rate Limiting** - Can be implemented per email
✅ **Unique Email** - No duplicate registrations allowed

## Testing

### Test Credentials (Pre-seeded):
- Student: `student@example.com` / `password`
- School: `school@example.com` / `password`
- Embassy: `embassy@example.com` / `password`
- Employer: `employer@example.com` / `password`

### Test New Registration:
1. Go to http://localhost:3000/auth/register
2. Select role and fill form
3. Check terminal/logs for verification code (if email not configured)
4. Or check email inbox for verification code

## Troubleshooting

### "Email already registered"
- User already has an account with this email
- Use a different email address

### "Verification code expired"
- Code expires in 24 hours
- Register again to get a new code

### "Invalid verification code"
- Ensure you're entering the exact code
- Check for leading/trailing spaces

### Email not received
- Check spam/junk folder
- Verify EMAIL_USER and EMAIL_PASSWORD are correct
- Check server logs for email sending errors

## Future Enhancements

- [ ] Resend verification code functionality
- [ ] Password reset via email
- [ ] Account recovery options
- [ ] Verification email templates
- [ ] Rate limiting on registration attempts
- [ ] Organization verification (domain check)
- [ ] Admin approval for certain roles
