import Link from 'next/link';
import { COMPANY } from '@/data/company';

export default function ContactCTA() {
  return (
    <section id="contact" className="py-20 px-4 bg-brand-bg">
      <div className="max-w-4xl mx-auto">
        <div className="bg-hero-pattern rounded-3xl p-8 md:p-14 text-center overflow-hidden relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -left-10 w-64 h-64 rounded-full bg-brand-green blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-80 h-80 rounded-full bg-brand-accent blur-3xl" />
          </div>

          <div className="relative">
            <span className="inline-block text-brand-accent font-semibold text-sm uppercase tracking-wide mb-3">
              Ready to Get Started?
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Get Your Free Estimate Today
            </h2>
            <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
              Takes less than 2 minutes. Instant price range, no obligation. Or just give us a call.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/estimate"
                className="inline-flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-green-500 transition-colors shadow-lg"
              >
                Start Free Estimate
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href={`tel:${COMPANY.phone}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {COMPANY.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                No obligation
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Instant results
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
