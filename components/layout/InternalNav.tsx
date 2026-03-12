'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { twMerge } from 'tailwind-merge';
import { safeRemoveSession } from '@/lib/utils/storage';

const NAV_ITEMS = [
  { href: '/internal', label: 'Dashboard', icon: '📊', exact: true },
  { href: '/internal/quotes', label: 'Quotes', icon: '📋' },
  { href: '/internal/quote/new', label: 'New Quote', icon: '➕' },
  { href: '/internal/settings', label: 'Settings', icon: '⚙️' },
];

export default function InternalNav() {
  const pathname = usePathname();

  const handleLogout = () => {
    safeRemoveSession('greenline-internal-access');
    window.location.href = '/internal';
  };

  return (
    <nav className="bg-brand-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-2 mr-6 shrink-0">
            <div className="w-7 h-7 bg-brand-green rounded-md flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M17 8C8 10 5.9 16.17 3.82 19H5.8c.38-.72 1.03-1.62 1.95-2.4C9.68 14.95 12.68 14 16 14c4 0 7-3 7-7 0-1.5-.5-2.9-1.3-4.1L17 8z"/>
              </svg>
            </div>
            <span className="font-bold text-sm hidden sm:block">Greenline Internal</span>
          </div>
          {NAV_ITEMS.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href) && item.href !== '/internal';
            return (
              <Link
                key={item.href}
                href={item.href}
                className={twMerge(
                  'px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5',
                  active
                    ? 'bg-white/20 text-white'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                )}
              >
                <span className="hidden sm:inline">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-gray-400 hover:text-white text-sm transition-colors hidden sm:block"
          >
            ← Public Site
          </Link>
          <button
            onClick={handleLogout}
            className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded hover:bg-white/10 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
