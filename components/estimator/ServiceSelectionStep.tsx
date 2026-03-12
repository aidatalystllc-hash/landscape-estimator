'use client';

import { useState } from 'react';
import { useEstimatorStore } from '@/lib/store/estimatorStore';
import { getServicesByCategory } from '@/data/services';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { ServiceCategory } from '@/data/services';
import type { ServiceFrequency } from '@/lib/pricing/types';

interface Props {
  type: ServiceCategory;
  onNext: () => void;
  onBack: () => void;
}

const FREQUENCIES: { value: ServiceFrequency; label: string }[] = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Every 2 Weeks' },
  { value: 'monthly', label: 'Monthly' },
];

export default function ServiceSelectionStep({ type, onNext, onBack }: Props) {
  const { selectedServices, addService, removeService } = useEstimatorStore();
  const [error, setError] = useState('');
  const services = getServicesByCategory(type);

  const isSelected = (id: string) => selectedServices.some((s) => s.serviceId === id);

  const toggleService = (id: string) => {
    if (isSelected(id)) {
      removeService(id);
    } else {
      addService({ serviceId: id, frequency: type === 'maintenance' ? 'weekly' : 'once' });
    }
    setError('');
  };

  const setFrequency = (id: string, freq: ServiceFrequency) => {
    addService({ serviceId: id, frequency: freq });
  };

  const handleNext = () => {
    if (selectedServices.length === 0) {
      setError('Please select at least one service to continue.');
      return;
    }
    onNext();
  };

  const popular = services.filter((s) => s.popular);
  const other = services.filter((s) => !s.popular);

  return (
    <div className="space-y-5">
      <Card>
        <h2 className="font-bold text-lg text-brand-charcoal mb-1">Select Your Services</h2>
        <p className="text-sm text-gray-500 mb-5">Choose all that apply. You can add multiple services.</p>

        {popular.length > 0 && (
          <div className="mb-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Most Popular</p>
            <div className="space-y-2">
              {popular.map((svc) => {
                const selected = isSelected(svc.id);
                const sel = selectedServices.find((s) => s.serviceId === svc.id);
                return (
                  <div key={svc.id}>
                    <button
                      type="button"
                      onClick={() => toggleService(svc.id)}
                      className={`w-full text-left rounded-xl border-2 p-3.5 flex items-center gap-3 transition-all ${
                        selected
                          ? 'border-brand-green bg-green-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                        selected ? 'bg-brand-green border-brand-green' : 'border-gray-300'
                      }`}>
                        {selected && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-lg">{svc.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold text-sm ${selected ? 'text-brand-green' : 'text-brand-charcoal'}`}>
                            {svc.name}
                          </span>
                          <span className="text-xs text-gray-400">· {svc.unit}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{svc.description}</p>
                      </div>
                    </button>
                    {/* Frequency selector for maintenance */}
                    {selected && type === 'maintenance' && svc.id !== 'aeration' && svc.id !== 'overseeding' && (
                      <div className="ml-8 mt-1.5 flex gap-2">
                        {FREQUENCIES.map((f) => (
                          <button
                            key={f.value}
                            type="button"
                            onClick={() => setFrequency(svc.id, f.value)}
                            className={`text-xs px-3 py-1 rounded-full border font-medium transition-all ${
                              sel?.frequency === f.value
                                ? 'border-brand-green bg-brand-green text-white'
                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {other.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Additional Services</p>
            <div className="space-y-2">
              {other.map((svc) => {
                const selected = isSelected(svc.id);
                const sel = selectedServices.find((s) => s.serviceId === svc.id);
                return (
                  <div key={svc.id}>
                    <button
                      type="button"
                      onClick={() => toggleService(svc.id)}
                      className={`w-full text-left rounded-xl border-2 p-3.5 flex items-center gap-3 transition-all ${
                        selected
                          ? 'border-brand-green bg-green-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                        selected ? 'bg-brand-green border-brand-green' : 'border-gray-300'
                      }`}>
                        {selected && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-lg">{svc.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold text-sm ${selected ? 'text-brand-green' : 'text-brand-charcoal'}`}>
                            {svc.name}
                          </span>
                          <span className="text-xs text-gray-400">· {svc.unit}</span>
                        </div>
                        <p className="text-xs text-gray-500">{svc.description}</p>
                      </div>
                    </button>
                    {selected && type === 'maintenance' && svc.id !== 'aeration' && svc.id !== 'overseeding' && (
                      <div className="ml-8 mt-1.5 flex gap-2">
                        {FREQUENCIES.map((f) => (
                          <button
                            key={f.value}
                            type="button"
                            onClick={() => setFrequency(svc.id, f.value)}
                            className={`text-xs px-3 py-1 rounded-full border font-medium transition-all ${
                              sel?.frequency === f.value
                                ? 'border-brand-green bg-brand-green text-white'
                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {error && (
          <p className="mt-3 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
        )}

        {selectedServices.length > 0 && (
          <div className="mt-4 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-brand-green">{selectedServices.length}</span> service{selectedServices.length !== 1 ? 's' : ''} selected
            </p>
          </div>
        )}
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
