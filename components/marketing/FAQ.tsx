'use client';

import { useState } from 'react';
import { FAQS } from '@/data/faqs';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-brand-green font-semibold text-sm uppercase tracking-wide mb-2">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal">
            Common Questions
          </h2>
          <p className="text-gray-500 mt-3">
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-xl overflow-hidden transition-all ${
                openIndex === i ? 'border-brand-green shadow-sm' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <button
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className={`font-semibold text-sm md:text-base ${openIndex === i ? 'text-brand-green' : 'text-brand-charcoal'}`}>
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 shrink-0 transition-transform ${openIndex === i ? 'rotate-180 text-brand-green' : 'text-gray-400'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-4">
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
