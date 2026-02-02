'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';

interface SchoolData {
  id: string;
  name: string;
  country: string;
  accreditation_number?: string;
  website?: string;
}

export function useSchool() {
  const { data: session, status } = useSession();
  const [school, setSchool] = useState<SchoolData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSchool() {
      if (status === 'loading') return;
      
      if (!session?.user?.id) {
        setError('Not authenticated');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/school/info', {
          method: 'GET',
          credentials: 'include',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch school data');
        }

        const data = await response.json();
        setSchool(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchSchool();
  }, [session, status]);

  return { school, loading, error, isAuthenticated: !!session?.user };
}
