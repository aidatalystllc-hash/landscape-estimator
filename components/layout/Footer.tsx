import Link from 'next/link';
import { COMPANY } from '@/data/company';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M17 8C8 10 5.9 16.17 3.82 19H5.8c.38-.72 1.03-1.62 1.95-2.4C9.68 14.95 12.68 14 16 14c4 0 7-3 7-7 0-1.5-.5-2.9-1.3-4.1L17 8z"/>
                </svg>
              </div>
              <span className="font-bold text-white text-lg">
                Greenline<span className="text-brand-green"> Outdoor</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Professional landscaping services since {COMPANY.founded}. Licensed, insured, and committed to your satisfaction.
            </p>
            <div className="mt-4 flex gap-3">
              <a href={COMPANY.social.facebook} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
                </svg>
              </a>
              <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/estimate/maintenance" className="hover:text-brand-green transition-colors">Lawn Maintenance</Link></li>
              <li><Link href="/estimate/installation" className="hover:text-brand-green transition-colors">Landscape Installation</Link></li>
              <li><Link href="/estimate/onetime" className="hover:text-brand-green transition-colors">One-Time Services</Link></li>
              <li><Link href="/estimate" className="hover:text-brand-green transition-colors">Get an Estimate</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 shrink-0">📞</span>
                <a href={`tel:${COMPANY.phone}`} className="hover:text-brand-green transition-colors">{COMPANY.phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 shrink-0">✉️</span>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-green transition-colors">{COMPANY.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 shrink-0">📍</span>
                <span>{COMPANY.address}, {COMPANY.city}, {COMPANY.state}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 shrink-0">🕐</span>
                <span>{COMPANY.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p>{COMPANY.license} &bull; {COMPANY.insurance}</p>
        </div>
      </div>
    </footer>
  );
}
