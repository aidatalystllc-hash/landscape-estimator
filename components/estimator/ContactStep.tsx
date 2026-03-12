'use client';

import { useState } from 'react';
import { useEstimatorStore } from '@/lib/store/estimatorStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { validateContact } from '@/lib/utils/validation';

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function ContactStep({ onNext, onBack }: Props) {
  const { contact, setContact } = useEstimatorStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleNext = () => {
    const result = validateContact(contact);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    onNext();
  };

  return (
    <div className="space-y-5">
      <Card>
        <div className="mb-5">
          <h2 className="font-bold text-lg text-brand-charcoal mb-1">Almost Done!</h2>
          <p className="text-sm text-gray-500">
            Enter your contact info to see your estimate. We&apos;ll follow up with a detailed proposal if you&apos;re interested.
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="Your Name"
            required
            value={contact.name}
            onChange={(e) => setContact({ name: e.target.value })}
            error={errors.name}
            placeholder="Jane Smith"
            autoComplete="name"
          />
          <Input
            label="Email Address"
            type="email"
            required
            value={contact.email}
            onChange={(e) => setContact({ email: e.target.value })}
            error={errors.email}
            placeholder="jane@example.com"
            autoComplete="email"
          />
          <Input
            label="Phone Number"
            type="tel"
            required
            value={contact.phone}
            onChange={(e) => setContact({ phone: e.target.value })}
            error={errors.phone}
            placeholder="(555) 555-0100"
            autoComplete="tel"
          />
          <Input
            label="Property Address"
            required
            value={contact.address}
            onChange={(e) => setContact({ address: e.target.value })}
            error={errors.address}
            placeholder="123 Main St, Springfield, OH 45502"
            autoComplete="street-address"
          />
        </div>

        <div className="mt-5 p-3 bg-gray-50 rounded-xl flex items-start gap-2">
          <svg className="w-4 h-4 text-brand-green shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <p className="text-xs text-gray-500 leading-relaxed">
            Your info is private and only used to prepare your estimate and follow-up. We never sell your data or spam.
          </p>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onBack} className="flex-1">← Back</Button>
        <Button onClick={handleNext} size="lg" className="flex-2 flex-grow-[2]">
          See My Estimate →
        </Button>
      </div>
    </div>
  );
}
