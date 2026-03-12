import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/utils/currency';
import { COMPANY } from '@/data/company';
import type { Quote } from '@/lib/pricing/types';

interface Props {
  quote: Quote;
}

export default function ProposalPreview({ quote }: Props) {
  return (
    <Card className="text-xs leading-relaxed overflow-hidden">
      {/* Header */}
      <div className="bg-brand-charcoal -mx-5 -mt-5 px-5 py-4 mb-4">
        <p className="text-white font-bold text-sm">{COMPANY.name}</p>
        <p className="text-gray-400 text-xs">{COMPANY.phone} · {COMPANY.email}</p>
      </div>

      <div className="font-bold text-sm text-brand-charcoal mb-1">PROPOSAL</div>
      <div className="text-gray-500 mb-3">
        {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
      </div>

      {quote.customerName && (
        <div className="bg-gray-50 rounded-lg p-2.5 mb-3">
          <div className="font-semibold">{quote.customerName}</div>
          {quote.customerAddress && <div className="text-gray-500">{quote.customerAddress}</div>}
        </div>
      )}

      {quote.title && (
        <div className="font-semibold mb-3 text-brand-charcoal">{quote.title}</div>
      )}

      {quote.lineItems.length > 0 && (
        <div className="mb-3">
          <div className="grid grid-cols-3 text-gray-400 font-semibold border-b border-gray-100 pb-1 mb-1.5">
            <div className="col-span-2">Item</div>
            <div className="text-right">Amount</div>
          </div>
          {quote.lineItems.slice(0, 6).map((li) => (
            <div key={li.id} className="grid grid-cols-3 py-1 border-b border-gray-50">
              <div className="col-span-2 truncate">{li.description || '(no description)'}</div>
              <div className="text-right">{formatCurrency(li.quantity * li.unitPrice)}</div>
            </div>
          ))}
          {quote.lineItems.length > 6 && (
            <div className="text-gray-400 italic py-1">...and {quote.lineItems.length - 6} more</div>
          )}
        </div>
      )}

      <div className="border-t border-gray-200 pt-2 space-y-1">
        <div className="flex justify-between">
          <span className="text-gray-500">Subtotal</span>
          <span>{formatCurrency(quote.subtotal)}</span>
        </div>
        {quote.contingencyAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-500">Contingency</span>
            <span>{formatCurrency(quote.contingencyAmount)}</span>
          </div>
        )}
        {quote.taxAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-500">Tax</span>
            <span>{formatCurrency(quote.taxAmount)}</span>
          </div>
        )}
        <div className="flex justify-between font-bold text-sm text-brand-green border-t border-gray-200 pt-1.5">
          <span>Total</span>
          <span>{formatCurrency(quote.grandTotal)}</span>
        </div>
      </div>

      {quote.terms && (
        <div className="mt-3 pt-2 border-t border-gray-100">
          <span className="font-semibold">Terms: </span>
          <span className="text-gray-500">{quote.terms}</span>
        </div>
      )}
    </Card>
  );
}
