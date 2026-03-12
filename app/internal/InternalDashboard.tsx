'use client';

import Link from 'next/link';
import InternalNav from '@/components/layout/InternalNav';
import { useQuoteStore } from '@/lib/store/quoteStore';
import { formatCurrency } from '@/lib/utils/currency';

export default function InternalDashboard() {
  const { quotes } = useQuoteStore();

  const stats = {
    total: quotes.length,
    draft: quotes.filter((q) => q.status === 'draft').length,
    sent: quotes.filter((q) => q.status === 'sent').length,
    accepted: quotes.filter((q) => q.status === 'accepted').length,
    totalValue: quotes
      .filter((q) => q.status === 'accepted')
      .reduce((sum, q) => sum + q.grandTotal, 0),
    pipelineValue: quotes
      .filter((q) => q.status === 'sent')
      .reduce((sum, q) => sum + q.grandTotal, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <InternalNav />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-brand-charcoal">Sales Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back to Greenline Outdoor Co.</p>
          </div>
          <Link
            href="/internal/quote/new"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Quote
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-card">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Total Quotes</p>
            <p className="text-2xl font-bold text-brand-charcoal mt-1">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-card">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Draft</p>
            <p className="text-2xl font-bold text-gray-500 mt-1">{stats.draft}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-card">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Sent</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{stats.sent}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-card">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Accepted</p>
            <p className="text-2xl font-bold text-brand-green mt-1">{stats.accepted}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-card col-span-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Pipeline</p>
            <p className="text-lg font-bold text-blue-600 mt-1">{formatCurrency(stats.pipelineValue)}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-card col-span-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Won</p>
            <p className="text-lg font-bold text-brand-green mt-1">{formatCurrency(stats.totalValue)}</p>
          </div>
        </div>

        {/* Recent Quotes */}
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-brand-charcoal">Recent Quotes</h2>
            <Link href="/internal/quotes" className="text-sm text-brand-green hover:underline font-medium">
              View All
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {quotes.slice(0, 5).map((quote) => (
              <Link key={quote.id} href={`/internal/quote/${quote.id}`} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-medium text-brand-charcoal">{quote.customerName}</p>
                  <p className="text-sm text-gray-500">{quote.title}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-brand-charcoal">{formatCurrency(quote.grandTotal)}</p>
                  <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium mt-1 ${
                    quote.status === 'accepted' ? 'bg-green-100 text-green-700' :
                    quote.status === 'sent' ? 'bg-blue-100 text-blue-700' :
                    quote.status === 'declined' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                  </span>
                </div>
              </Link>
            ))}
            {quotes.length === 0 && (
              <div className="px-6 py-8 text-center text-gray-400">
                <p>No quotes yet.</p>
                <Link href="/internal/quote/new" className="text-brand-green hover:underline text-sm mt-1 inline-block">
                  Create your first quote →
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
