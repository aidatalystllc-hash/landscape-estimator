'use client';

import { useState } from 'react';
import { useEstimatorStore } from '@/lib/store/estimatorStore';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Slider } from '@/components/ui/Slider';
import { Card } from '@/components/ui/Card';
import type { PropertyType, PropertyCondition } from '@/lib/pricing/types';

const SIZE_GUIDE = [
  { label: 'Small — city lot', sqFt: 2000, example: 'Typical urban row home' },
  { label: 'Average residential', sqFt: 5000, example: '~0.1 acre — most suburban homes' },
  { label: 'Large residential', sqFt: 10000, example: '~0.25 acre' },
  { label: 'Large lot', sqFt: 20000, example: '~0.5 acre' },
  { label: 'Small acreage', sqFt: 43560, example: '1 acre' },
];

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function PropertyDetailsStep({ onNext, onBack }: Props) {
  const { propertyDetails, setPropertyDetails } = useEstimatorStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!propertyDetails.lawnArea || propertyDetails.lawnArea < 100) {
      errs.lawnArea = 'Please enter a lawn area of at least 100 sq ft';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  return (
    <div className="space-y-5">
      <Card>
        <h2 className="font-bold text-lg text-brand-charcoal mb-1">Tell Us About Your Property</h2>
        <p className="text-sm text-gray-500 mb-5">This helps us calculate an accurate estimate for your needs.</p>

        {/* Property Type */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
          <div className="grid grid-cols-3 gap-3">
            {([
              { value: 'residential', label: 'Residential', icon: '🏠' },
              { value: 'commercial', label: 'Commercial', icon: '🏢' },
              { value: 'hoa', label: 'HOA / Common', icon: '🏘️' },
            ] as { value: PropertyType; label: string; icon: string }[]).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPropertyDetails({ propertyType: opt.value })}
                className={`rounded-xl border-2 p-3 flex flex-col items-center gap-1 text-xs font-medium transition-all ${
                  propertyDetails.propertyType === opt.value
                    ? 'border-brand-green bg-green-50 text-brand-green'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                <span className="text-2xl">{opt.icon}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lawn Area */}
        <div className="mb-5">
          <div className="flex justify-between items-end mb-2">
            <label className="text-sm font-medium text-gray-700">Approximate Lawn Area (sq ft)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={propertyDetails.lawnArea || ''}
                onChange={(e) => setPropertyDetails({ lawnArea: parseInt(e.target.value) || 0 })}
                className="w-28 text-right border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-green"
                placeholder="0"
                min={0}
                max={500000}
              />
              <span className="text-sm text-gray-500">sq ft</span>
            </div>
          </div>
          <Slider
            min={0}
            max={50000}
            step={250}
            value={propertyDetails.lawnArea}
            onChange={(e) => setPropertyDetails({ lawnArea: parseInt(e.target.value) })}
          />
          {errors.lawnArea && <p className="text-xs text-red-600 mt-1">{errors.lawnArea}</p>}

          {/* Size guide */}
          <div className="mt-3 bg-gray-50 rounded-xl p-3">
            <p className="text-xs font-medium text-gray-500 mb-2">Not sure? Use these as a guide:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {SIZE_GUIDE.map((g) => (
                <button
                  key={g.sqFt}
                  type="button"
                  onClick={() => setPropertyDetails({ lawnArea: g.sqFt })}
                  className="text-left text-xs px-3 py-1.5 rounded-lg hover:bg-brand-green hover:text-white bg-white border border-gray-200 transition-colors group"
                >
                  <span className="font-medium">{g.label}</span>
                  <span className="text-gray-400 group-hover:text-green-100 ml-1">— {g.sqFt.toLocaleString()} sq ft</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Property Condition */}
        <div className="mb-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Current Property Condition</label>
          <div className="grid grid-cols-3 gap-3">
            {([
              { value: 'good', label: 'Well Maintained', desc: 'Regular care, minor issues', icon: '😊' },
              { value: 'fair', label: 'Average', desc: 'Some overgrowth or bare spots', icon: '😐' },
              { value: 'poor', label: 'Needs Work', desc: 'Overgrown or neglected', icon: '😬' },
            ] as { value: PropertyCondition; label: string; desc: string; icon: string }[]).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPropertyDetails({ condition: opt.value })}
                className={`rounded-xl border-2 p-3 flex flex-col items-center gap-1 text-center transition-all ${
                  propertyDetails.condition === opt.value
                    ? 'border-brand-green bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl">{opt.icon}</span>
                <span className={`text-xs font-semibold ${propertyDetails.condition === opt.value ? 'text-brand-green' : 'text-gray-700'}`}>{opt.label}</span>
                <span className="text-xs text-gray-400 hidden sm:block">{opt.desc}</span>
              </button>
            ))}
          </div>
          {propertyDetails.condition === 'poor' && (
            <p className="mt-2 text-xs text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg">
              ⚠️ First-visit for overgrown properties may take additional time. This is reflected in your estimate range.
            </p>
          )}
        </div>
      </Card>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onBack} className="flex-1">
          ← Back
        </Button>
        <Button onClick={handleNext} className="flex-2 flex-grow-[2]">
          Continue →
        </Button>
      </div>
    </div>
  );
}
