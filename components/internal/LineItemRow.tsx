'use client';

import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { formatCurrency } from '@/lib/utils/currency';
import type { LineItem, LineItemType } from '@/lib/pricing/types';

interface Props {
  item: LineItem;
  onChange: (updates: Partial<LineItem>) => void;
  onRemove: () => void;
}

export default function LineItemRow({ item, onChange, onRemove }: Props) {
  const total = (item.quantity || 0) * (item.unitPrice || 0);

  return (
    <div className="bg-gray-50 rounded-xl p-3">
      {/* Mobile layout */}
      <div className="flex items-start gap-2 mb-2">
        <div className="flex-1">
          <input
            type="text"
            value={item.description}
            onChange={(e) => onChange({ description: e.target.value })}
            className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-green"
            placeholder="Service description..."
          />
        </div>
        <button
          onClick={onRemove}
          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
          title="Remove"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
      <div className="grid grid-cols-5 gap-2 items-center">
        <div className="col-span-1">
          <input
            type="number"
            value={item.quantity}
            min={0}
            onChange={(e) => onChange({ quantity: parseFloat(e.target.value) || 0 })}
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white text-center focus:outline-none focus:ring-2 focus:ring-brand-green"
            placeholder="Qty"
          />
        </div>
        <div className="col-span-1">
          <input
            type="text"
            value={item.unit}
            onChange={(e) => onChange({ unit: e.target.value })}
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-green"
            placeholder="unit"
          />
        </div>
        <div className="col-span-1">
          <input
            type="number"
            value={item.unitPrice}
            min={0}
            step={0.01}
            onChange={(e) => onChange({ unitPrice: parseFloat(e.target.value) || 0 })}
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white text-right focus:outline-none focus:ring-2 focus:ring-brand-green"
            placeholder="$0.00"
          />
        </div>
        <div className="col-span-1">
          <select
            value={item.type}
            onChange={(e) => onChange({ type: e.target.value as LineItemType })}
            className="w-full border border-gray-200 rounded-lg px-1.5 py-1.5 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-green"
          >
            <option value="service">Service</option>
            <option value="labor">Labor</option>
            <option value="material">Material</option>
            <option value="equipment">Equipment</option>
          </select>
        </div>
        <div className="col-span-1 text-right">
          <span className="text-sm font-semibold text-brand-charcoal">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}
