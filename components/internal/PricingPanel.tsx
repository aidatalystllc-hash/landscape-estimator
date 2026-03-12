import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/utils/currency';
import type { Quote } from '@/lib/pricing/types';

interface Props {
  quote: Quote;
}

export default function PricingPanel({ quote }: Props) {
  const laborCount = quote.lineItems.filter((li) => li.type === 'labor').length;
  const materialCount = quote.lineItems.filter((li) => li.type === 'material').length;
  const serviceCount = quote.lineItems.filter((li) => li.type === 'service').length;
  const equipmentCount = quote.lineItems.filter((li) => li.type === 'equipment').length;

  return (
    <Card>
      <h3 className="font-semibold text-brand-charcoal text-sm mb-3">Cost Breakdown</h3>
      <div className="space-y-2.5">
        {[
          { label: 'Services', count: serviceCount, amount: quote.lineItems.filter((li) => li.type === 'service').reduce((s, li) => s + li.quantity * li.unitPrice, 0), color: 'bg-blue-400' },
          { label: 'Labor', count: laborCount, amount: quote.laborTotal, color: 'bg-brand-green' },
          { label: 'Materials', count: materialCount, amount: quote.materialsTotal, color: 'bg-orange-400' },
          { label: 'Equipment', count: equipmentCount, amount: quote.equipmentTotal, color: 'bg-purple-400' },
        ].map((row) => {
          const pct = quote.subtotal > 0 ? (row.amount / quote.subtotal) * 100 : 0;
          return (
            <div key={row.label}>
              <div className="flex justify-between text-xs mb-0.5">
                <span className="text-gray-600 font-medium">{row.label}</span>
                <span className="text-gray-500">{formatCurrency(row.amount)}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${row.color} rounded-full transition-all`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Total line items</span>
          <span className="font-medium">{quote.lineItems.length}</span>
        </div>
      </div>
    </Card>
  );
}
