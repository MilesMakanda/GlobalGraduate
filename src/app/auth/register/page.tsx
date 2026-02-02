'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type UserRole = 'school_admin' | 'employer' | 'embassy_official';

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  organizationName: string;
  role: UserRole;
}

interface VerificationStep {
  email: string;
  code: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<'role' | 'form' | 'verification'>('role');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
    organizationName: '',
    role: 'employer',
  });
  const [verificationData, setVerificationData] = useState<VerificationStep>({
    email: '',
    code: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const roleInfo: Record<UserRole, { title: string; description: string; icon: string }> = {
    employer: {
      title: 'Employer',
      description: 'Find and recruit international talent',
      icon: '💼',
    },
    school_admin: {
      title: 'School/University',
      description: 'Verify students and manage credentials',
      icon: '🏫',
    },
    embassy_official: {
      title: 'Embassy',
      description: 'Track and support your citizens abroad',
      icon: '🏛️',
    },
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setFormData({ ...formData, role });
    setStep('form');
    setError('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const validateForm = () => {
    if (!formData.email) {
      setError('Email is required');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Invalid email format');
      return false;
    }
    if (!formData.password) {
      setError('Password is required');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (!formData.organizationName) {
      setError('Organization name is required');
      return false;
    }
    return true;
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          organizationName: formData.organizationName,
          role: formData.role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Registration failed');
        setLoading(false);
        return;
      }

      setVerificationData({ email: formData.email, code: '' });
      setMessage('Verification code sent to your email. Check your inbox.');
      setStep('verification');
    } catch (err) {
      setError('An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationData.code) {
      setError('Verification code is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: verificationData.email,
          code: verificationData.code,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Verification failed');
        setLoading(false);
        return;
      }

      setMessage('Email verified successfully! Redirecting to login...');
      setTimeout(() => router.push('/auth/login'), 2000);
    } catch (err) {
      setError('An error occurred during verification');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToRole = () => {
    setStep('role');
    setError('');
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      organizationName: '',
      role: 'employer',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        {/* Step 1: Role Selection */}
        {step === 'role' && (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                GraduateGlobal
              </h1>
              <p className="text-gray-600">Create your account</p>
            </div>

            <p className="text-center text-gray-700 font-semibold mb-6">
              Select your role to get started
            </p>

            <div className="space-y-4">
              {(Object.entries(roleInfo) as Array<[UserRole, typeof roleInfo[UserRole]]>).map(
                ([role, info]) => (
                  <button
                    key={role}
                    onClick={() => handleRoleSelect(role)}
                    className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition text-left"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{info.icon}</span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{info.title}</h3>
                        <p className="text-sm text-gray-600">{info.description}</p>
                      </div>
                    </div>
                  </button>
                )
              )}
            </div>

            <p className="text-center text-sm text-gray-600 mt-6">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-blue-600 hover:underline font-semibold">
                Sign in
              </Link>
            </p>
          </>
        )}

        {/* Step 2: Registration Form */}
        {step === 'form' && selectedRole && (
          <>
            <div className="text-center mb-6">
              <div className="text-3xl mb-2">{roleInfo[selectedRole].icon}</div>
              <h2 className="text-2xl font-bold text-gray-900">
                Register as {roleInfo[selectedRole].title}
              </h2>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Organization Name
                </label>
                <input
                  type="text"
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your organization name"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your@organization.com"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="At least 8 characters"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Re-enter your password"
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <button
              onClick={handleBackToRole}
              disabled={loading}
              className="w-full mt-3 text-gray-600 hover:text-gray-900 font-semibold py-2"
            >
              ← Back to role selection
            </button>
          </>
        )}

        {/* Step 3: Email Verification */}
        {step === 'verification' && (
          <>
            <div className="text-center mb-6">
              <div className="text-3xl mb-2">✉️</div>
              <h2 className="text-2xl font-bold text-gray-900">Verify Your Email</h2>
              <p className="text-gray-600 text-sm mt-2">
                We've sent a verification code to<br />
                <strong>{verificationData.email}</strong>
              </p>
            </div>

            {message && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded text-sm mb-4">
                {message}
              </div>
            )}

            <form onSubmit={handleVerifyCode} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verification Code
                </label>
                <input
                  type="text"
                  value={verificationData.code}
                  onChange={(e) =>
                    setVerificationData({ ...verificationData, code: e.target.value.toUpperCase() })
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-lg tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
              >
                {loading ? 'Verifying...' : 'Verify Email'}
              </button>
            </form>

            <button
              onClick={() => setStep('form')}
              disabled={loading}
              className="w-full mt-3 text-gray-600 hover:text-gray-900 font-semibold py-2"
            >
              ← Back to registration
            </button>

            <p className="text-center text-xs text-gray-500 mt-4">
              Didn't receive the code? Check your spam folder or try registering again.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
