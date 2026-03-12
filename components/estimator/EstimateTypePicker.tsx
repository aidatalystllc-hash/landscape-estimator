'use client';

import { useRouter } from 'next/navigation';
import { useEstimatorStore } from '@/lib/store/estimatorStore';
import type { EstimateType } from '@/lib/pricing/types';

const TYPES: {
  id: EstimateType;
  title: string;
  description: string;
  icon: string;
  examples: string[];
  href: string;
  color: string;
  badge: string;
}[] = [
  {
    id: 'maintenance',
    title: 'Recurring Maintenance',
    description: 'Keep your lawn and property maintained year-round with regular visits.',
    icon: '🌿',
    examples: ['Mowing & edging', 'Fertilization programs', 'Weed control', 'Aeration & overseeding'],
    href: '/estimate/maintenance',
    color: 'border-green-200 hover:border-brand-green',
    badge: 'Most Popular',
  },
  {
    id: 'installation',
    title: 'Landscape Installation',
    description: 'New hardscape or landscape features installed by our experienced crews.',
    icon: '🧱',
    examples: ['Patio & walkway', 'Retaining walls', 'Sod installation', 'Garden beds'],
    href: '/estimate/installation',
    color: 'border-blue-200 hover:border-blue-500',
    badge: 'Project',
  },
  {
    id: 'onetime',
    title: 'One-Time Service',
    description: 'A single visit for cleanup, mulch, or other seasonal services.',
    icon: '🌸',
    examples: ['Spring / fall cleanup', 'Mulch installation', 'Leaf removal', 'Shrub trimming'],
    href: '/estimate/onetime',
    color: 'border-orange-200 hover:border-orange-500',
    badge: 'On-Demand',
  },
];

export default function EstimateTypePicker() {
  const router = useRouter();
  const { setEstimateType, reset } = useEstimatorStore();

  const handleSelect = (type: EstimateType, href: string) => {
    reset();
    setEstimateType(type);
    router.push(href);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {TYPES.map((t) => (
        <button
          key={t.id}
          onClick={() => handleSelect(t.id, t.href)}
          className={`group relative bg-white rounded-2xl border-2 p-6 text-left transition-all duration-200 shadow-card hover:shadow-card-hover cursor-pointer ${t.color}`}
        >
          {/* Badge */}
          <span className="absolute top-4 right-4 text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
            {t.badge}
          </span>

          <span className="text-4xl mb-4 block">{t.icon}</span>
          <h3 className="font-bold text-lg text-brand-charcoal mb-2">{t.title}</h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">{t.description}</p>

          <ul className="space-y-1.5 mb-5">
            {t.examples.map((ex) => (
              <li key={ex} className="flex items-center gap-2 text-xs text-gray-600">
                <svg className="w-3.5 h-3.5 text-brand-green shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                {ex}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 text-brand-green text-sm font-semibold group-hover:gap-2 transition-all">
            Select this type
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
}
