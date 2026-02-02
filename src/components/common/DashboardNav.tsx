'use client';

import Link from 'next/link';
import { useAuth, signOutUser } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export function DashboardNav() {
  const { user, role } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOutUser();
  };

  const getDashboardLinks = () => {
    switch (role) {
      case 'student':
        return [
          { href: '/student/employers', label: 'Find Employers' },
        ];
      case 'school_admin':
        return [
          { href: '/school/dashboard', label: 'Dashboard' },
          { href: '/school/students', label: 'Students' },
          { href: '/school/credentials', label: 'Credentials' },
          { href: '/school/alumni', label: 'Alumni' },
          { href: '/school/profile', label: 'School Profile' },
        ];
      case 'embassy_official':
        return [
          { href: '/embassy/dashboard', label: 'Dashboard' },
          { href: '/embassy/citizens', label: 'Citizens' },
          { href: '/embassy/services', label: 'Services' },
          { href: '/embassy/requests', label: 'Requests' },
        ];
      case 'employer':
        return [
          { href: '/employer/profile', label: 'Company Profile' },
        ];
      default:
        return [];
    }
  };

  const links = getDashboardLinks();

  return (
    <nav className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <Link href="/" className="text-2xl font-bold">
            GraduateGlobal
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">{user?.email}</span>
            <button
              onClick={handleSignOut}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm transition"
            >
              Sign Out
            </button>
          </div>
        </div>
        <div className="flex gap-6 flex-wrap">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-blue-400 transition text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
