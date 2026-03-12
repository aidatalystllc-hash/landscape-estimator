import { ProgressBar } from '@/components/ui/ProgressBar';

interface Props {
  margin: number; // 0-100
}

export default function MarginIndicator({ margin }: Props) {
  const safe = Math.min(100, Math.max(0, margin || 0));
  const color = safe >= 40 ? 'green' : safe >= 25 ? 'yellow' : 'red';
  const label = safe >= 40 ? 'Healthy Margin' : safe >= 25 ? 'Acceptable' : 'Low Margin';

  return (
    <div className="mt-4 p-3 bg-gray-50 rounded-xl">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-medium text-gray-600">Gross Margin</span>
        <div className="flex items-center gap-1.5">
          <span className={`text-xs font-bold ${color === 'green' ? 'text-green-600' : color === 'yellow' ? 'text-yellow-600' : 'text-red-600'}`}>
            {safe}%
          </span>
          <span className="text-xs text-gray-400">· {label}</span>
        </div>
      </div>
      <ProgressBar value={safe} color={color} size="sm" />
      <p className="text-xs text-gray-400 mt-1.5">
        Target: 35–50% gross margin for landscaping services
      </p>
    </div>
  );
}
