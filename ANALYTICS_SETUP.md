# Google Analytics 4 Setup Guide

## Overview
Google Analytics 4 (GA4) is integrated into AbroadSkills to track user interactions and engagement metrics.

## Setup Instructions

### 1. Create a Google Analytics Account
1. Go to [Google Analytics](https://analytics.google.com)
2. Sign in with your Google account
3. Click "Create" to start a new property
4. Name it "AbroadSkills" or your preferred name
5. Select your timezone and reporting currency

### 2. Create a Web Property
1. In the Property settings, click "Create Stream"
2. Select "Web" as your platform
3. Enter your website URL (e.g., `http://localhost:3000` for development or your production domain)
4. Name the stream (e.g., "Website")

### 3. Get Your Measurement ID
1. After creating the stream, you'll see your Measurement ID
2. It will be in format: `G-XXXXXXXXXX`
3. Copy this ID

### 4. Add to Environment Variables
1. Open your `.env.local` file
2. Add: `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` (replace with your actual ID)
3. Restart your development server

## Tracked Events

### Automatic Page Views
- All page navigation is tracked automatically

### Custom Events Tracked

#### Student & Employer Interactions
- `view_student_profile` - When a student profile is viewed
- `view_employer` - When an employer is viewed
- `view_profile` - When authenticated user views their profile

#### Search & Filtering
- `search` - Search queries with result count
- `apply_filter` - Filter applications by type

#### User Actions
- `send_message` - When a message is sent
- `user_interaction` - General user interactions

#### Authentication
- `sign_up` - New user registration with role
- `login` - User login with role

## Viewing Analytics

### Real-Time Dashboard
1. Go to [Google Analytics](https://analytics.google.com)
2. Select your property
3. Click "Realtime" to see live activity

### Reports
- **Users Overview** - Total users, new users, engagement
- **Pages & Screens** - Which pages are most visited
- **Events** - Custom events tracked
- **Conversions** - Track specific goals

## Implementation Details

### Where Analytics Code Runs
- **Root Layout** (`src/app/layout.tsx`): Initializes GA4 for all pages
- **GA4 Config** (`src/lib/analytics/ga4.ts`): Provides tracking functions

### Using Tracking Functions

#### Track Page View
```typescript
import { trackPageView } from '@/lib/analytics/ga4';

trackPageView('/student/dashboard', 'Student Dashboard');
```

#### Track Search
```typescript
import { trackSearch } from '@/lib/analytics/ga4';

trackSearch('Data Science', 5); // Search term + result count
```

#### Track Filter Usage
```typescript
import { trackFilterUsage } from '@/lib/analytics/ga4';

trackFilterUsage('nationality', 'Zimbabwe');
```

#### Track Custom Events
```typescript
import { trackEvent } from '@/lib/analytics/ga4';

trackEvent('custom_event', {
  category: 'engagement',
  value: 100,
});
```

## Privacy Considerations

### Data Collection
- GA4 collects anonymized data by default
- No personally identifiable information is sent by default
- Ensure you have a privacy policy that mentions analytics

### GDPR Compliance
- Add cookie consent banner for EU users
- Users should opt-in to analytics
- Include analytics in your privacy policy

### Recommended Actions
1. Add a cookie consent banner
2. Update privacy policy mentioning GA4
3. In GA Analytics settings, enable "data anonymization"

## Troubleshooting

### Not Seeing Data
1. Check Measurement ID is correct
2. Ensure `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set
3. Check browser console for errors
4. Wait 24-48 hours for initial data to appear

### Events Not Tracking
1. Verify the tracking function is being called
2. Check that Measurement ID is in environment
3. Look for JavaScript errors in browser console
4. Confirm gtag library loaded

## Dashboard Setup

### Recommended Dashboards to Create
1. **Overview Dashboard** - Key metrics at a glance
2. **Student Engagement** - Student profile views and interactions
3. **Employer Behavior** - Employer searches and interactions
4. **Funnel Analysis** - Registration → Login → Profile Completion

## Next Steps

1. Enable conversion tracking for:
   - Successful registrations
   - Profile completions
   - Messages sent

2. Create custom audiences:
   - High-engagement users
   - Employers searching students
   - Students viewing employers

3. Set up alerts for:
   - Traffic anomalies
   - Low engagement pages
   - High-value events

## Resources
- [Google Analytics 4 Documentation](https://support.google.com/analytics/answer/10089681)
- [GA4 Ecommerce Implementation](https://developers.google.com/analytics/devguides/collection/ga4)
- [GA4 Event Reference](https://support.google.com/analytics/answer/9267744)
