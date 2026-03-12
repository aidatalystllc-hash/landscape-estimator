interface Props {
  confidence: 'high' | 'medium' | 'low';
  showLabel?: boolean;
}

const config = {
  high: {
    label: 'High Confidence',
    icon: '●●●',
    className: 'bg-green-500/20 text-green-300 border border-green-500/30',
  },
  medium: {
    label: 'Medium Confidence',
    icon: '●●○',
    className: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
  },
  low: {
    label: 'Rough Estimate',
    icon: '●○○',
    className: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
  },
};

export default function ConfidenceBadge({ confidence, showLabel = true }: Props) {
  const c = config[confidence];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.className}`}>
      <span className="text-xs tracking-tighter">{c.icon}</span>
      {showLabel && c.label}
    </span>
  );
}
