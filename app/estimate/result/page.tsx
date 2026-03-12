'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ResultCard from '@/components/estimator/ResultCard';
import ChatPanel from '@/components/chat/ChatPanel';
import { useEstimatorStore } from '@/lib/store/estimatorStore';
import { calculateEstimate } from '@/lib/pricing/engine';

export default function ResultPage() {
  const router = useRouter();
  const { contact, propertyDetails, selectedServices, estimateType } = useEstimatorStore();

  useEffect(() => {
    if (!contact.name || !propertyDetails.lawnArea) {
      router.replace('/estimate');
    }
  }, [contact.name, propertyDetails.lawnArea, router]);

  if (!contact.name || !propertyDetails.lawnArea) {
    return null;
  }

  const result = calculateEstimate({
    type: estimateType,
    propertyDetails,
    selectedServices,
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-brand-charcoal mb-2">
              Your Estimate is Ready, {contact.name.split(' ')[0]}!
            </h1>
            <p className="text-gray-600">
              Here&apos;s your personalized price range based on the details you provided.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ResultCard result={result} contact={contact} propertyDetails={propertyDetails} selectedServices={selectedServices} estimateType={estimateType} />
            </div>
            <div className="lg:col-span-1">
              <ChatPanel />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
