'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { safeGetSession, safeSetSession } from '@/lib/utils/storage';

const ACCESS_KEY = 'greenline-internal-access';

interface Props {
  children: ReactNode;
}

export default function AccessGate({ children }: Props) {
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const expectedCode =
    (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_INTERNAL_ACCESS_CODE) ||
    'GREENLINE2024';

  useEffect(() => {
    const saved = safeGetSession(ACCESS_KEY);
    if (saved === expectedCode) {
      setUnlocked(true);
    }
    setLoading(false);
  }, [expectedCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === expectedCode.toUpperCase()) {
      safeSetSession(ACCESS_KEY, expectedCode);
      setUnlocked(true);
      setError('');
    } else {
      setError('Incorrect access code. Please try again.');
      setCode('');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-green border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-brand-charcoal flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-brand-green rounded-xl flex items-center justify-center mx-auto mb-3">
            <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
              <path d="M17 8C8 10 5.9 16.17 3.82 19H5.8c.38-.72 1.03-1.62 1.95-2.4C9.68 14.95 12.68 14 16 14c4 0 7-3 7-7 0-1.5-.5-2.9-1.3-4.1L17 8z"/>
            </svg>
          </div>
          <h1 className="text-xl font-bold text-brand-charcoal">Internal Portal</h1>
          <p className="text-sm text-gray-500 mt-1">Enter your access code to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Access Code</label>
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green"
              placeholder="Enter access code"
              autoComplete="current-password"
              autoFocus
            />
            {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-brand-green text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-green-600 transition-colors"
          >
            Access Dashboard →
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-4">
          Default code: <span className="font-mono font-medium">GREENLINE2024</span>
        </p>
      </div>
    </div>
  );
}
