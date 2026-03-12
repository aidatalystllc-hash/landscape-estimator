import AccessGate from '@/components/internal/AccessGate';
import InternalNav from '@/components/layout/InternalNav';
import QuoteList from '@/components/internal/QuoteList';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Quote Library',
};

export default function QuotesPage() {
  return (
    <AccessGate>
      <div className="min-h-screen bg-gray-50">
        <InternalNav />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-brand-charcoal">Quote Library</h1>
            <p className="text-gray-500 text-sm mt-1">All quotes — draft, sent, and closed.</p>
          </div>
          <QuoteList />
        </main>
      </div>
    </AccessGate>
  );
}
