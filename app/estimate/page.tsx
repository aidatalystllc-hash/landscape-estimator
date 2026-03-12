import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import EstimateTypePicker from '@/components/estimator/EstimateTypePicker';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get an Estimate',
  description: 'Choose your service type and get an instant landscaping estimate.',
};

export default function EstimatePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-3">
              Get Your Free Estimate
            </h1>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Tell us about your project and we&apos;ll give you an instant price range — no salesperson required.
            </p>
          </div>
          <EstimateTypePicker />
        </div>
      </main>
      <Footer />
    </div>
  );
}
