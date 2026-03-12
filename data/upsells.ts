export interface UpsellSuggestion {
  id: string;
  title: string;
  description: string;
  triggerServices: string[];
  estimatedAdd: number;
  addUnit: string;
  benefit: string;
}

export const UPSELLS: UpsellSuggestion[] = [
  {
    id: 'upsell-aeration',
    title: 'Add Core Aeration',
    description: 'Pair with your fertilization for dramatically better results.',
    triggerServices: ['fertilization'],
    estimatedAdd: 185,
    addUnit: 'per visit',
    benefit: 'Reduces compaction so fertilizer reaches roots 40% more effectively.',
  },
  {
    id: 'upsell-overseeding',
    title: 'Add Overseeding',
    description: 'Thicken thin areas after aeration for a fuller lawn.',
    triggerServices: ['aeration'],
    estimatedAdd: 145,
    addUnit: 'per visit',
    benefit: 'Best results when done immediately after aeration. Fills bare spots naturally.',
  },
  {
    id: 'upsell-preemergent',
    title: 'Add Pre-Emergent Weed Control',
    description: 'Stop crabgrass and annual weeds before they start.',
    triggerServices: ['mowing', 'fertilization'],
    estimatedAdd: 65,
    addUnit: 'per application',
    benefit: 'Applied in early spring and fall — prevents 95% of annual weeds.',
  },
  {
    id: 'upsell-mulch',
    title: 'Add Mulch Installation',
    description: 'Fresh mulch dramatically improves curb appeal.',
    triggerServices: ['spring_cleanup', 'fall_cleanup'],
    estimatedAdd: 475,
    addUnit: 'starting at',
    benefit: 'Retains moisture, suppresses weeds, and makes beds look great all season.',
  },
  {
    id: 'upsell-shrubs',
    title: 'Include Shrub Trimming',
    description: 'Keep shrubs and hedges neat and healthy.',
    triggerServices: ['mowing', 'spring_cleanup'],
    estimatedAdd: 95,
    addUnit: 'per visit',
    benefit: 'Regular shaping promotes healthy growth and improves curb appeal.',
  },
  {
    id: 'upsell-irrigation',
    title: 'Consider an Irrigation System',
    description: 'Newly installed sod needs consistent water — automate it.',
    triggerServices: ['sod_install'],
    estimatedAdd: 2800,
    addUnit: 'starting at',
    benefit: 'Proper irrigation increases sod survival rate and reduces water waste by 30%.',
  },
  {
    id: 'upsell-edging',
    title: 'Add Bed Edging',
    description: 'Clean, crisp edges between lawn and beds.',
    triggerServices: ['mulch_install', 'garden_beds'],
    estimatedAdd: 120,
    addUnit: 'typical property',
    benefit: 'Fresh edges make your mulch installation look 10x better.',
  },
];

export function getUpsellsForServices(serviceIds: string[]): UpsellSuggestion[] {
  return UPSELLS.filter((u) =>
    u.triggerServices.some((t) => serviceIds.includes(t))
  ).filter((u) => !serviceIds.includes(u.id.replace('upsell-', '')));
}
