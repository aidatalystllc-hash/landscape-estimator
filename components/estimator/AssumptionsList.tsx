'use client';

import { useState } from 'react';

interface Props {
  assumptions: string[];
}

export default function AssumptionsList({ assumptions }: Props) {
  const [open, setOpen] = useState(false);
  const unique = Array.from(new Set(assumptions));

  if (unique.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium text-gray-700">Estimate Assumptions</span>
          <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">{unique.length}</span>
        </div>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mt-3 mb-2">
            This estimate is based on the following assumptions. Actual pricing may vary.
          </p>
          <ul className="space-y-1.5">
            {unique.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
