'use client';

import Link from 'next/link';

export function DashboardFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-100 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Beta Notice */}
          <div>
            <h3 className="text-xl font-bold text-white mb-3">GraduateGlobal</h3>
            <div className="bg-blue-900 bg-opacity-50 border border-blue-600 rounded-lg p-3 mb-3">
              <p className="text-xs text-blue-100 leading-relaxed">
                <strong>⚠️ Beta Testing:</strong> This platform is currently in beta testing phase. We appreciate your feedback and patience.
              </p>
            </div>
            <p className="text-sm text-gray-400">
              Connecting international students with employers globally through verified credentials.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-gray-400 hover:text-white transition">
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* For Students */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">For Students</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/students" className="text-gray-400 hover:text-white transition">
                  Browse Profiles
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-gray-400 hover:text-white transition">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <p className="text-center text-sm text-gray-400">
            &copy; {currentYear} GraduateGlobal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
