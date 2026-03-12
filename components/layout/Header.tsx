'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M17 8C8 10 5.9 16.17 3.82 19H5.8c.38-.72 1.03-1.62 1.95-2.4C9.68 14.95 12.68 14 16 14c4 0 7-3 7-7 0-1.5-.5-2.9-1.3-4.1L17 8z"/>
            </svg>
          </div>
          <span className="font-bold text-brand-charcoal text-lg leading-tight">
            Greenline<span className="text-brand-green"> Outdoor</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/#services" className="hover:text-brand-green transition-colors">Services</Link>
          <Link href="/#why-us" className="hover:text-brand-green transition-colors">Why Us</Link>
          <Link href="/#faq" className="hover:text-brand-green transition-colors">FAQ</Link>
          <Link href="/#contact" className="hover:text-brand-green transition-colors">Contact</Link>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/estimate"
            className="bg-brand-green text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors"
          >
            Get Free Estimate
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-brand-green transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-4">
          <Link href="/#services" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link href="/#why-us" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Why Us</Link>
          <Link href="/#faq" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>FAQ</Link>
          <Link href="/#contact" className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link
            href="/estimate"
            className="bg-brand-green text-white px-4 py-2.5 rounded-lg text-sm font-semibold text-center hover:bg-green-600 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Get Free Estimate
          </Link>
        </div>
      )}
    </header>
  );
}
