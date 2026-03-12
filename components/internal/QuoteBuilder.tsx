'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useQuoteStore, createEmptyQuote, recalcQuoteTotals } from '@/lib/store/quoteStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/Badge';
import { showToast } from '@/components/ui/Toast';
import { ToastContainer } from '@/components/ui/Toast';
import LineItemRow from './LineItemRow';
import PricingPanel from './PricingPanel';
import UpsellPanel from './UpsellPanel';
import ProposalPreview from './ProposalPreview';
import MarginIndicator from './MarginIndicator';
import { formatCurrency } from '@/lib/utils/currency';
import { exportQuotePDF } from '@/lib/utils/pdf';
import type { Quote, LineItem, QuoteStatus } from '@/lib/pricing/types';

interface Props {
  quoteId: string | null;
}

function generateLineItemId() {
  return 'li-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}

export default function QuoteBuilder({ quoteId }: Props) {
  const router = useRouter();
  const { quotes, addQuote, updateQuote, getQuote, seedIfEmpty } = useQuoteStore();
  const [quote, setQuote] = useState<Quote>(createEmptyQuote());
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    seedIfEmpty();
  }, [seedIfEmpty]);

  useEffect(() => {
    if (quoteId) {
      const existing = getQuote(quoteId);
      if (existing) {
        setQuote(existing);
      } else {
        router.replace('/internal/quotes');
      }
    }
  }, [quoteId, getQuote, router]);

  const updateTotals = useCallback((q: Quote): Quote => {
    const totals = recalcQuoteTotals(q.lineItems, q.travelCharge, q.contingencyPct, q.taxRate);
    return { ...q, ...totals };
  }, []);

  const setField = <K extends keyof Quote>(key: K, value: Quote[K]) => {
    setQuote((prev) => {
      const updated = { ...prev, [key]: value };
      const withTotals = updateTotals(updated);
      return withTotals;
    });
    setDirty(true);
  };

  const addLineItem = () => {
    const newItem: LineItem = {
      id: generateLineItemId(),
      description: '',
      quantity: 1,
      unit: 'each',
      unitPrice: 0,
      type: 'service',
      laborHours: 0,
      laborRate: 50,
    };
    setField('lineItems', [...quote.lineItems, newItem]);
  };

  const updateLineItem = (id: string, updates: Partial<LineItem>) => {
    setField(
      'lineItems',
      quote.lineItems.map((li) => (li.id === id ? { ...li, ...updates } : li))
    );
  };

  const removeLineItem = (id: string) => {
    setField('lineItems', quote.lineItems.filter((li) => li.id !== id));
  };

  const handleSave = async (statusOverride?: QuoteStatus) => {
    setSaving(true);
    try {
      const toSave = statusOverride ? { ...quote, status: statusOverride } : quote;
      if (quoteId) {
        updateQuote(quoteId, toSave);
        showToast('Quote saved!', 'success');
      } else {
        addQuote(toSave);
        showToast('Quote created!', 'success');
        router.replace('/internal/quotes');
      }
      setDirty(false);
    } catch (err) {
      showToast('Save failed. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      await exportQuotePDF(quote);
      showToast('PDF exported!', 'success');
    } catch {
      showToast('PDF export failed.', 'error');
    }
  };

  return (
    <div className="space-y-5">
      <ToastContainer />

      {/* Top action bar */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex items-center gap-3">
          <StatusBadge status={quote.status} />
          {dirty && <span className="text-xs text-amber-600 font-medium">• Unsaved changes</span>}
        </div>
        <div className="flex gap-2 flex-wrap">
          <Select
            options={[
              { value: 'draft', label: 'Draft' },
              { value: 'sent', label: 'Sent' },
              { value: 'accepted', label: 'Accepted' },
              { value: 'declined', label: 'Declined' },
              { value: 'archived', label: 'Archived' },
            ]}
            value={quote.status}
            onChange={(e) => setField('status', e.target.value as QuoteStatus)}
            className="w-36"
          />
          <Button variant="ghost" size="sm" onClick={() => setPreview(!preview)}>
            {preview ? 'Hide Preview' : 'Preview'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportPDF}>
            Export PDF
          </Button>
          <Button size="sm" loading={saving} onClick={() => handleSave()}>
            Save Quote
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Main form */}
        <div className="xl:col-span-2 space-y-5">
          {/* Customer Info */}
          <Card>
            <h2 className="font-bold text-base text-brand-charcoal mb-4">Customer Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Quote Title"
                value={quote.title}
                onChange={(e) => setField('title', e.target.value)}
                placeholder="e.g. Weekly Lawn Mowing for Smith Residence"
                className="sm:col-span-2"
              />
              <Input
                label="Customer Name"
                value={quote.customerName}
                onChange={(e) => setField('customerName', e.target.value)}
                placeholder="John Smith"
              />
              <Input
                label="Email"
                type="email"
                value={quote.customerEmail}
                onChange={(e) => setField('customerEmail', e.target.value)}
                placeholder="john@example.com"
              />
              <Input
                label="Phone"
                type="tel"
                value={quote.customerPhone}
                onChange={(e) => setField('customerPhone', e.target.value)}
                placeholder="(555) 555-0100"
              />
              <Input
                label="Valid Until"
                type="date"
                value={quote.validUntil}
                onChange={(e) => setField('validUntil', e.target.value)}
              />
              <Input
                label="Property Address"
                value={quote.customerAddress}
                onChange={(e) => setField('customerAddress', e.target.value)}
                placeholder="123 Main St, Springfield, OH"
                className="sm:col-span-2"
              />
            </div>
          </Card>

          {/* Line Items */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-base text-brand-charcoal">Line Items</h2>
              <Button variant="outline" size="sm" onClick={addLineItem}>
                + Add Line
              </Button>
            </div>

            {quote.lineItems.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">No line items yet.</p>
                <button onClick={addLineItem} className="text-brand-green text-sm hover:underline mt-1">
                  Add your first line item →
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Header */}
                <div className="hidden md:grid grid-cols-12 gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wide pb-1 border-b border-gray-100">
                  <div className="col-span-4">Description</div>
                  <div className="col-span-1 text-center">Qty</div>
                  <div className="col-span-2">Unit</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-2 text-right">Total</div>
                  <div className="col-span-1" />
                </div>
                {quote.lineItems.map((item) => (
                  <LineItemRow
                    key={item.id}
                    item={item}
                    onChange={(updates) => updateLineItem(item.id, updates)}
                    onRemove={() => removeLineItem(item.id)}
                  />
                ))}
              </div>
            )}
          </Card>

          {/* Totals */}
          <Card>
            <h2 className="font-bold text-base text-brand-charcoal mb-4">Pricing Summary</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <Input
                label="Travel Charge ($)"
                type="number"
                min={0}
                value={String(quote.travelCharge)}
                onChange={(e) => setField('travelCharge', parseFloat(e.target.value) || 0)}
              />
              <Input
                label="Contingency (%)"
                type="number"
                min={0}
                max={50}
                value={String(quote.contingencyPct)}
                onChange={(e) => setField('contingencyPct', parseFloat(e.target.value) || 0)}
              />
              <Input
                label="Tax Rate (%)"
                type="number"
                min={0}
                max={20}
                value={String(quote.taxRate)}
                onChange={(e) => setField('taxRate', parseFloat(e.target.value) || 0)}
              />
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">{formatCurrency(quote.subtotal)}</span>
              </div>
              {quote.travelCharge > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Travel</span>
                  <span>{formatCurrency(quote.travelCharge)}</span>
                </div>
              )}
              {quote.contingencyAmount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Contingency ({quote.contingencyPct}%)</span>
                  <span>{formatCurrency(quote.contingencyAmount)}</span>
                </div>
              )}
              {quote.taxAmount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax ({quote.taxRate}%)</span>
                  <span>{formatCurrency(quote.taxAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-brand-charcoal border-t border-gray-200 pt-2 mt-1">
                <span>Grand Total</span>
                <span className="text-brand-green text-lg">{formatCurrency(quote.grandTotal)}</span>
              </div>
            </div>

            <MarginIndicator margin={quote.grossMarginPct} />
          </Card>

          {/* Notes & Terms */}
          <Card>
            <h2 className="font-bold text-base text-brand-charcoal mb-4">Notes &amp; Terms</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Internal Notes</label>
                <textarea
                  value={quote.notes}
                  onChange={(e) => setField('notes', e.target.value)}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green resize-none"
                  placeholder="Site conditions, access notes, special instructions..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Terms</label>
                <textarea
                  value={quote.terms}
                  onChange={(e) => setField('terms', e.target.value)}
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green resize-none"
                  placeholder="Payment due within 30 days of service..."
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          <PricingPanel quote={quote} />
          <UpsellPanel
            selectedServiceIds={quote.lineItems.map((li) => li.description.toLowerCase().replace(/\s+/g, '_'))}
          />
          {preview && <ProposalPreview quote={quote} />}
        </div>
      </div>
    </div>
  );
}
