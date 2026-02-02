/**
 * Google Analytics 4 Configuration
 * Add your GA4 Measurement ID from your Google Analytics account
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

// Global gtag function type
declare global {
  interface Window {
    dataLayer: any[];
    gtag: Function;
  }
}

/**
 * Initialize Google Analytics
 */
export const initializeGA = () => {
  if (!GA_MEASUREMENT_ID) {
    console.warn('Google Analytics Measurement ID not configured');
    return;
  }

  if (typeof window === 'undefined') return;

  // Add GA4 script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function() {
    window.dataLayer.push(arguments);
  }
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
  });
};

/**
 * Track page view
 */
export const trackPageView = (page_path: string, page_title?: string) => {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;

  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', 'page_view', {
      page_path,
      page_title,
    });
  }
};

/**
 * Track custom events
 */
export const trackEvent = (
  event_name: string,
  event_data?: Record<string, any>
) => {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;

  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', event_name, event_data);
  }
};

/**
 * Track user interactions
 */
export const trackInteraction = (
  interaction_type: string,
  element_name: string,
  additional_data?: Record<string, any>
) => {
  trackEvent('user_interaction', {
    interaction_type,
    element_name,
    ...additional_data,
  });
};

/**
 * Track student profile view
 */
export const trackStudentProfileView = (
  student_id: string,
  student_name: string
) => {
  trackEvent('view_student_profile', {
    student_id,
    student_name,
  });
};

/**
 * Track employer view
 */
export const trackEmployerView = (employer_id: string, company_name: string) => {
  trackEvent('view_employer', {
    employer_id,
    company_name,
  });
};

/**
 * Track filter usage
 */
export const trackFilterUsage = (
  filter_type: string,
  filter_value: string
) => {
  trackEvent('apply_filter', {
    filter_type,
    filter_value,
  });
};

/**
 * Track search
 */
export const trackSearch = (search_query: string, result_count: number) => {
  trackEvent('search', {
    search_term: search_query,
    result_count,
  });
};

/**
 * Track message sent
 */
export const trackMessageSent = (recipient_type: string) => {
  trackEvent('send_message', {
    recipient_type,
  });
};

/**
 * Track profile view (authenticated)
 */
export const trackProfileView = (profile_type: string) => {
  trackEvent('view_profile', {
    profile_type,
  });
};

/**
 * Track registration
 */
export const trackRegistration = (user_role: string) => {
  trackEvent('sign_up', {
    method: 'email',
    user_role,
  });
};

/**
 * Track login
 */
export const trackLogin = (user_role: string) => {
  trackEvent('login', {
    method: 'email',
    user_role,
  });
};
