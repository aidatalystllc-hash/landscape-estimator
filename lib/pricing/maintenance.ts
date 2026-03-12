import type { PricingConfig, PropertyDetails, ServiceSelection, EstimateLineItem, PriceRange } from './types';

function safeNum(val: number | string | boolean | undefined | null, fallback = 0): number {
  if (typeof val === 'boolean') return fallback;
  const n = typeof val === 'string' ? parseFloat(val) : Number(val);
  return isFinite(n) ? n : fallback;
}

function range(expected: number, lowPct = 0.85, highPct = 1.2): PriceRange {
  const e = Math.round(expected * 100) / 100;
  return {
    low: Math.round(expected * lowPct * 100) / 100,
    expected: e,
    high: Math.round(expected * highPct * 100) / 100,
  };
}

export function calculateMowing(
  config: PricingConfig,
  property: PropertyDetails,
  selection: ServiceSelection
): EstimateLineItem {
  const sqFt = safeNum(property.lawnArea, 3000);
  const isCommercial = property.propertyType !== 'residential';
  const rawCost = sqFt * config.mowing.ratePerSqFt;
  const minimum = isCommercial ? config.mowing.minCommercial : config.mowing.minResidential;
  const perVisit = Math.max(rawCost, minimum);

  // condition multiplier
  const condMult = property.condition === 'poor' ? 1.15 : property.condition === 'fair' ? 1.05 : 1.0;
  const adjusted = perVisit * condMult;

  const freq = selection.frequency ?? 'weekly';
  const freqLabel = freq === 'weekly' ? 'per week' : freq === 'biweekly' ? 'every 2 weeks' : 'per month';
  const assumptions: string[] = [
    `Lawn area: ~${sqFt.toLocaleString()} sq ft`,
    `Service frequency: ${freqLabel}`,
    'Includes mow, edge, trim, and blow',
  ];
  if (property.condition === 'poor') assumptions.push('Overgrown surcharge applied (first visit may require extra time)');

  return {
    serviceId: 'mowing',
    name: 'Lawn Mowing',
    description: `Mow, edge, trim, and blow (${freqLabel})`,
    priceRange: range(adjusted),
    frequency: freq,
    assumptions,
  };
}

export function calculateFertilization(
  config: PricingConfig,
  property: PropertyDetails
): EstimateLineItem {
  const sqFt = safeNum(property.lawnArea, 3000);
  const thousands = sqFt / 1000;
  const perApp = Math.max(thousands * config.fertilization.ratePerThousandSqFt, 55);
  const assumptions = [
    `Lawn area: ~${sqFt.toLocaleString()} sq ft`,
    'Per-application price, typically 4-6 applications per year',
    'Includes slow-release granular fertilizer',
  ];
  return {
    serviceId: 'fertilization',
    name: 'Fertilization',
    description: 'Seasonal fertilization application',
    priceRange: range(perApp, 0.88, 1.18),
    assumptions,
  };
}

export function calculateWeedControl(
  config: PricingConfig,
  property: PropertyDetails
): EstimateLineItem {
  const sqFt = safeNum(property.lawnArea, 3000);
  const thousands = sqFt / 1000;
  const perApp = Math.max(thousands * config.weedControl.ratePerThousandSqFt, 50);
  return {
    serviceId: 'weed_control',
    name: 'Weed Control',
    description: 'Pre and post-emergent weed treatment',
    priceRange: range(perApp, 0.88, 1.18),
    assumptions: [
      `Lawn area: ~${sqFt.toLocaleString()} sq ft`,
      'Per-application price',
      'Separate treatments for pre and post-emergent',
    ],
  };
}

export function calculateAeration(
  config: PricingConfig,
  property: PropertyDetails
): EstimateLineItem {
  const sqFt = safeNum(property.lawnArea, 3000);
  const thousands = sqFt / 1000;
  const cost = Math.max(thousands * config.aeration.ratePerThousandSqFt, 85);
  return {
    serviceId: 'aeration',
    name: 'Core Aeration',
    description: 'Mechanical core aeration to reduce compaction',
    priceRange: range(cost, 0.9, 1.15),
    frequency: 'once',
    assumptions: [
      `Lawn area: ~${sqFt.toLocaleString()} sq ft`,
      'Core aeration with tow-behind aerator',
      'Best performed in fall for cool-season grass',
    ],
  };
}

export function calculateOverseeding(
  config: PricingConfig,
  property: PropertyDetails
): EstimateLineItem {
  const sqFt = safeNum(property.lawnArea, 3000);
  const thousands = sqFt / 1000;
  const cost = Math.max(thousands * config.overseeding.ratePerThousandSqFt, 95);
  return {
    serviceId: 'overseeding',
    name: 'Overseeding',
    description: 'Seed application to thicken lawn',
    priceRange: range(cost, 0.88, 1.2),
    frequency: 'once',
    assumptions: [
      `Lawn area: ~${sqFt.toLocaleString()} sq ft`,
      'Premium turf-type fescue or bluegrass blend',
      'Starter fertilizer included',
      'Best results when combined with aeration',
    ],
  };
}

export function calculateShrubTrimming(
  config: PricingConfig,
  property: PropertyDetails,
  selection: ServiceSelection
): EstimateLineItem {
  const numShrubs = safeNum(selection.details?.shrubCount ?? property.numberOfShrubs ?? 10, 10);
  const cost = Math.max(numShrubs * config.shrubTrimming.perShrub, config.shrubTrimming.minimum);
  return {
    serviceId: 'shrub_trimming',
    name: 'Shrub Trimming',
    description: `Trim and shape ${numShrubs} shrubs/hedges`,
    priceRange: range(cost, 0.88, 1.2),
    assumptions: [
      `Estimated ${numShrubs} shrubs/hedges`,
      'Price per visit, frequency to be determined',
      'Clippings hauled away',
    ],
  };
}

export function calculateLeafRemoval(
  config: PricingConfig,
  property: PropertyDetails
): EstimateLineItem {
  const sqFt = safeNum(property.lawnArea, 3000);
  const thousands = sqFt / 1000;
  const cost = Math.max(thousands * config.leafRemoval.ratePerThousandSqFt, 120);
  return {
    serviceId: 'leaf_removal',
    name: 'Leaf Removal',
    description: 'Blow, collect, and haul away leaves',
    priceRange: range(cost, 0.8, 1.3),
    assumptions: [
      `Lawn area: ~${sqFt.toLocaleString()} sq ft`,
      'Per-visit price, typically 2-4 visits in fall',
      'Haul-away included',
      'Price varies by leaf volume',
    ],
  };
}
