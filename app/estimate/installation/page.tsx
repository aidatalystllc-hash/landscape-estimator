'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import StepWizard from '@/components/estimator/StepWizard';
import PropertyDetailsStep from '@/components/estimator/PropertyDetailsStep';
import ServiceSelectionStep from '@/components/estimator/ServiceSelectionStep';
import DetailsStep from '@/components/estimator/DetailsStep';
import ContactStep from '@/components/estimator/ContactStep';
import { useEstimatorStore } from '@/lib/store/estimatorStore';
import { useRouter } from 'next/navigation';

const STEPS = [
  { id: 'property', label: 'Property' },
  { id: 'services', label: 'Services' },
  { id: 'details', label: 'Details' },
  { id: 'contact', label: 'Contact' },
];

export default function InstallationEstimatePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const { setEstimateType } = useEstimatorStore();
  const router = useRouter();

  useState(() => {
    setEstimateType('installation');
  });

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/estimate/result');
    }
  };

  const handleBack = () => {
    if (currentStep === 0) {
      router.push('/estimate');
    } else {
      setCurrentStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <PropertyDetailsStep onNext={handleNext} onBack={handleBack} />;
      case 1:
        return <ServiceSelectionStep type="installation" onNext={handleNext} onBack={handleBack} />;
      case 2:
        return <DetailsStep type="installation" onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <ContactStep onNext={handleNext} onBack={handleBack} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-2 text-center">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-3">
              Installation Project
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-brand-charcoal">
              Landscaping Installation Estimate
            </h1>
          </div>
          <StepWizard steps={STEPS} currentStep={currentStep} />
          <div className="mt-6">{renderStep()}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
