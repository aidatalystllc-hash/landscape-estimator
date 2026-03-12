'use client';

import Link from 'next/link';
import { StatusBadge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils/currency';
import { useQuoteStore } from '@/lib/store/quoteStore';
import { showToast, ToastContainer } from '@/components/ui/Toast';
import type { Quote, QuoteStatus } from '@/lib/pricing/types';

interface Props {
  quote: Quote;
}

export default function QuoteCard({ quote }: Props) {
  const { setStatus, deleteQuote } = useQuoteStore();

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    if (confirm(`Delete quote for ${quote.customerName}?`)) {
      deleteQuote(quote.id);
      showToast('Quote deleted', 'info');
    }
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    setStatus(quote.id, e.target.value as QuoteStatus);
  };

  const formattedDate = new Date(quote.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-xl border border-gray-200 shadow-card hover:shadow-card-hover transition-all overflow-hidden">
        <Link href={`/internal/quote/${quote.id}`} className="block p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-brand-charcoal text-sm leading-snug line-clamp-2">
              {quote.title || '(Untitled Quote)'}
            </h3>
            <StatusBadge status={quote.status} />
          </div>
          <p className="text-sm text-gray-500 mb-1">{quote.customerName}</p>
          {quote.customerAddress && (
            <p className="text-xs text-gray-400 mb-3 truncate">{quote.customerAddress}</p>
          )}
          <div className="text-2xl font-bold text-brand-green mb-1">
            {formatCurrency(quote.grandTotal)}
          </div>
          <p className="text-xs text-gray-400">
            {quote.lineItems.length} line items · Updated {formattedDate}
          </p>
        </Link>
        <div className="border-t border-gray-100 px-4 py-2.5 flex items-center justify-between gap-2">
          <select
            value={quote.status}
            onChange={handleStatusChange}
            className="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-brand-green"
            onClick={(e) => e.stopPropagation()}
          >
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="accepted">Accepted</option>
            <option value="declined">Declined</option>
            <option value="archived">Archived</option>
          </select>
          <div className="flex gap-1.5">
            <Link
              href={`/internal/quote/${quote.id}`}
              className="text-xs px-2.5 py-1 rounded-md bg-brand-charcoal text-white hover:bg-gray-700 transition-colors font-medium"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="text-xs px-2.5 py-1 rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition-colors font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
