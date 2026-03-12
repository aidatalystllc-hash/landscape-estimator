import AccessGate from '@/components/internal/AccessGate';
import InternalNav from '@/components/layout/InternalNav';
import QuoteBuilder from '@/components/internal/QuoteBuilder';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Edit Quote',
};

interface Props {
  params: { id: string };
}

export default function EditQuotePage({ params }: Props) {
  return (
    <AccessGate>
      <div className="min-h-screen bg-gray-50">
        <InternalNav />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-brand-charcoal">Edit Quote</h1>
            <p className="text-gray-500 text-sm mt-1">Update the proposal details below.</p>
          </div>
          <QuoteBuilder quoteId={params.id} />
        </main>
      </div>
    </AccessGate>
  );
}
