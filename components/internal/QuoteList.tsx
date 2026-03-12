'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useQuoteStore } from '@/lib/store/quoteStore';
import QuoteCard from './QuoteCard';
import { Button } from '@/components/ui/Button';
import type { QuoteStatus } from '@/lib/pricing/types';

const STATUS_FILTERS: { value: QuoteStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Draft' },
  { value: 'sent', label: 'Sent' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'declined', label: 'Declined' },
  { value: 'archived', label: 'Archived' },
];

export default function QuoteList() {
  const { quotes, seedIfEmpty } = useQuoteStore();
  const [filter, setFilter] = useState<QuoteStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    seedIfEmpty();
  }, [seedIfEmpty]);

  const filtered = quotes.filter((q) => {
    const matchesStatus = filter === 'all' || q.status === filter;
    const searchLower = search.toLowerCase();
    const matchesSearch =
      !search ||
      q.customerName.toLowerCase().includes(searchLower) ||
      q.title.toLowerCase().includes(searchLower) ||
      q.customerAddress.toLowerCase().includes(searchLower);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search quotes..."
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
        />
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === f.value
                  ? 'bg-brand-charcoal text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {f.label}
              {f.value !== 'all' && (
                <span className="ml-1 opacity-60">
                  ({quotes.filter((q) => q.status === f.value).length})
                </span>
              )}
            </button>
          ))}
        </div>
        <Link href="/internal/quote/new">
          <Button size="sm">+ New Quote</Button>
        </Link>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No quotes found.</p>
          {search && (
            <button onClick={() => setSearch('')} className="text-brand-green text-sm mt-2 hover:underline">
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((q) => (
            <QuoteCard key={q.id} quote={q} />
          ))}
        </div>
      )}
    </div>
  );
}
