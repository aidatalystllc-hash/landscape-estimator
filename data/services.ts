export type ServiceCategory = 'maintenance' | 'installation' | 'onetime';

export interface ServiceDefinition {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory[];
  unit: string;
  icon: string;
  popular?: boolean;
  requiresDetails?: boolean;
}

export const SERVICES: ServiceDefinition[] = [
  // Maintenance
  {
    id: 'mowing',
    name: 'Lawn Mowing',
    description: 'Mow, edge, trim, and blow on every visit.',
    category: ['maintenance', 'onetime'],
    unit: 'per visit',
    icon: '🌿',
    popular: true,
  },
  {
    id: 'fertilization',
    name: 'Fertilization Program',
    description: 'Seasonal fertilization for a lush, green lawn.',
    category: ['maintenance', 'onetime'],
    unit: 'per application',
    icon: '🌱',
    popular: true,
    requiresDetails: true,
  },
  {
    id: 'weed_control',
    name: 'Weed Control',
    description: 'Pre and post-emergent weed treatments.',
    category: ['maintenance', 'onetime'],
    unit: 'per application',
    icon: '🚫',
    requiresDetails: true,
  },
  {
    id: 'aeration',
    name: 'Core Aeration',
    description: 'Deep core aeration to reduce compaction.',
    category: ['maintenance', 'onetime'],
    unit: 'per visit',
    icon: '⛏️',
    requiresDetails: true,
  },
  {
    id: 'overseeding',
    name: 'Overseeding',
    description: 'Thicken your lawn with premium seed varieties.',
    category: ['maintenance', 'onetime'],
    unit: 'per visit',
    icon: '🌾',
    requiresDetails: true,
  },
  {
    id: 'shrub_trimming',
    name: 'Shrub Trimming',
    description: 'Shape and maintain shrubs and hedges.',
    category: ['maintenance', 'onetime'],
    unit: 'per visit',
    icon: '✂️',
    requiresDetails: true,
  },
  {
    id: 'leaf_removal',
    name: 'Leaf Removal',
    description: 'Blow, vacuum, and haul away leaves.',
    category: ['maintenance', 'onetime'],
    unit: 'per visit',
    icon: '🍂',
    popular: true,
  },
  // One-time / seasonal
  {
    id: 'spring_cleanup',
    name: 'Spring Cleanup',
    description: 'Post-winter cleanup, edging, and bed prep.',
    category: ['onetime'],
    unit: 'flat rate',
    icon: '🌸',
    popular: true,
  },
  {
    id: 'fall_cleanup',
    name: 'Fall Cleanup',
    description: 'Leaf removal, bed cleanup, and winter prep.',
    category: ['onetime'],
    unit: 'flat rate',
    icon: '🍁',
    popular: true,
  },
  {
    id: 'mulch_install',
    name: 'Mulch Installation',
    description: 'Supply and install 2-3" of premium mulch.',
    category: ['installation', 'onetime'],
    unit: 'per cubic yard',
    icon: '🟫',
    popular: true,
    requiresDetails: true,
  },
  // Installation
  {
    id: 'sod_install',
    name: 'Sod Installation',
    description: 'Grade, prep, and install fresh sod.',
    category: ['installation'],
    unit: 'per sq ft',
    icon: '🟩',
    popular: true,
    requiresDetails: true,
  },
  {
    id: 'patio',
    name: 'Patio / Walkway',
    description: 'Design and install pavers, stone, or concrete.',
    category: ['installation'],
    unit: 'per sq ft',
    icon: '🧱',
    popular: true,
    requiresDetails: true,
  },
  {
    id: 'retaining_wall',
    name: 'Retaining Wall',
    description: 'Block, stone, or timber retaining walls.',
    category: ['installation'],
    unit: 'per linear ft',
    icon: '🏗️',
    requiresDetails: true,
  },
  {
    id: 'garden_beds',
    name: 'Garden Bed Install',
    description: 'New planting beds with edging and soil prep.',
    category: ['installation'],
    unit: 'per sq ft',
    icon: '🌺',
    requiresDetails: true,
  },
  {
    id: 'drainage',
    name: 'Drainage Solutions',
    description: 'French drains, dry creek beds, and grading.',
    category: ['installation'],
    unit: 'per linear ft',
    icon: '💧',
    requiresDetails: true,
  },
  {
    id: 'irrigation',
    name: 'Irrigation System',
    description: 'Install or repair in-ground irrigation.',
    category: ['installation'],
    unit: 'per zone',
    icon: '💦',
    requiresDetails: true,
  },
];

export function getServicesByCategory(category: ServiceCategory): ServiceDefinition[] {
  return SERVICES.filter((s) => s.category.includes(category));
}

export function getServiceById(id: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.id === id);
}
