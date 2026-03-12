import { Card } from '@/components/ui/Card';
import { getUpsellsForServices } from '@/data/upsells';
import { formatCurrency } from '@/lib/utils/currency';

interface Props {
  selectedServiceIds: string[];
}

export default function UpsellPanel({ selectedServiceIds }: Props) {
  const suggestions = getUpsellsForServices(selectedServiceIds);

  if (suggestions.length === 0) return null;

  return (
    <Card>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">💡</span>
        <h3 className="font-semibold text-brand-charcoal text-sm">Suggested Add-Ons</h3>
      </div>
      <div className="space-y-3">
        {suggestions.slice(0, 3).map((u) => (
          <div key={u.id} className="p-3 bg-green-50 rounded-xl border border-green-100">
            <div className="flex justify-between items-start mb-1">
              <span className="text-sm font-semibold text-brand-charcoal">{u.title}</span>
              <span className="text-xs text-brand-green font-medium shrink-0 ml-2">
                +{formatCurrency(u.estimatedAdd)}{' '}
                <span className="text-gray-400 font-normal">{u.addUnit}</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{u.benefit}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
