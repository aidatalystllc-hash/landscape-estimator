import type { PricingConfig, PropertyDetails, ServiceSelection, EstimateLineItem, PriceRange, PatioMaterial } from './types';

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

export function calculateMulchInstall(
  config: PricingConfig,
  _property: PropertyDetails,
  selection: ServiceSelection
): EstimateLineItem {
  const yards = safeNum(selection.details?.yards ?? selection.quantity ?? 5, 5);
  const material = yards * config.mulch.materialPerYard * config.markup.materials;
  const install = yards * config.mulch.installPerYard;
  const delivery = config.mulch.deliveryFlat;
  const total = material + install + delivery;
  return {
    serviceId: 'mulch_install',
    name: 'Mulch Installation',
    description: `Supply and install ${yards} cubic yards of premium mulch`,
    priceRange: range(total, 0.88, 1.15),
    frequency: 'once',
    assumptions: [
      `${yards} cubic yards of hardwood mulch`,
      '3-inch depth recommended for weed suppression',
      'Delivery included',
      'Old mulch removal not included (add ~$30/bed)',
    ],
  };
}

export function calculateSodInstall(
  config: PricingConfig,
  property: PropertyDetails,
  selection: ServiceSelection
): EstimateLineItem {
  const sqFt = safeNum(selection.details?.sqFt ?? selection.quantity ?? property.lawnArea, property.lawnArea);
  const material = sqFt * config.sod.ratePerSqFt * config.markup.materials;
  const prepAndInstall = sqFt * config.sod.prepRatePerSqFt;
  const total = material + prepAndInstall;
  return {
    serviceId: 'sod_install',
    name: 'Sod Installation',
    description: `Grade, prep, and install ${sqFt.toLocaleString()} sq ft of sod`,
    priceRange: range(total, 0.88, 1.2),
    frequency: 'once',
    assumptions: [
      `${sqFt.toLocaleString()} sq ft of premium sod`,
      'Site prep and grading included',
      'Starter fertilizer included',
      'Irrigation not included',
      'Watering by customer for first 3 weeks required',
    ],
  };
}

export function calculatePatioInstall(
  config: PricingConfig,
  _property: PropertyDetails,
  selection: ServiceSelection
): EstimateLineItem {
  const sqFt = safeNum(selection.details?.sqFt ?? selection.quantity ?? 200, 200);
  const material = (selection.details?.material as PatioMaterial) ?? 'concrete_pavers';
  const rateMap: Record<PatioMaterial, number> = {
    concrete_pavers: config.patio.concretePavers,
    bluestone: config.patio.bluestone,
    concrete: config.patio.concrete,
    brick: config.patio.brick,
  };
  const rate = rateMap[material] ?? config.patio.concretePavers;
  const total = sqFt * rate;
  const materialLabel: Record<PatioMaterial, string> = {
    concrete_pavers: 'concrete pavers',
    bluestone: 'bluestone',
    concrete: 'poured concrete',
    brick: 'brick pavers',
  };
  return {
    serviceId: 'patio',
    name: 'Patio / Walkway Installation',
    description: `Install ${sqFt} sq ft ${materialLabel[material]} patio`,
    priceRange: range(total, 0.85, 1.25),
    frequency: 'once',
    assumptions: [
      `${sqFt} sq ft of ${materialLabel[material]}`,
      'Base preparation included',
      'Standard flat-grade site',
      'Steps or walls not included',
      'Permit fees not included if required',
    ],
  };
}

export function calculateRetainingWall(
  config: PricingConfig,
  _property: PropertyDetails,
  selection: ServiceSelection
): EstimateLineItem {
  const linFt = safeNum(selection.details?.linearFeet ?? selection.quantity ?? 30, 30);
  const total = linFt * config.retainingWall.ratePerLinFt;
  return {
    serviceId: 'retaining_wall',
    name: 'Retaining Wall',
    description: `Install ${linFt} linear ft retaining wall`,
    priceRange: range(total, 0.82, 1.3),
    frequency: 'once',
    assumptions: [
      `${linFt} linear feet`,
      'Average height ~3 feet',
      'Allan Block or equivalent',
      'Base and drainage included',
      'Engineering/permits may be additional for walls >4 ft',
    ],
  };
}

export function calculateGardenBeds(
  config: PricingConfig,
  _property: PropertyDetails,
  selection: ServiceSelection
): EstimateLineItem {
  const sqFt = safeNum(selection.details?.sqFt ?? selection.quantity ?? 100, 100);
  // Approx $6-12/sqft for bed install (edging, soil prep, amendments)
  const ratePerSqFt = 9;
  const total = sqFt * ratePerSqFt;
  return {
    serviceId: 'garden_beds',
    name: 'Garden Bed Installation',
    description: `Install ${sqFt} sq ft of new planting beds`,
    priceRange: range(total, 0.85, 1.25),
    frequency: 'once',
    assumptions: [
      `${sqFt} sq ft of new beds`,
      'Edging, soil prep, and compost amendment included',
      'Plants not included (pricing separate)',
      'Mulch not included',
    ],
  };
}

export function calculateSeasonalCleanup(
  config: PricingConfig,
  property: PropertyDetails,
  _selection: ServiceSelection,
  season: 'spring' | 'fall'
): EstimateLineItem {
  const sqFt = safeNum(property.lawnArea, 3000);
  const thousands = sqFt / 1000;
  const cost = Math.max(thousands * config.seasonalCleanup.ratePerThousandSqFt, config.seasonalCleanup.minimum);
  const label = season === 'spring' ? 'Spring Cleanup' : 'Fall Cleanup';
  const includedItems = season === 'spring'
    ? ['Remove winter debris', 'Edge beds', 'First mow of season', 'Blow hard surfaces']
    : ['Leaf removal', 'Trim perennials', 'Blow and bag debris', 'Prep beds for winter'];
  return {
    serviceId: season === 'spring' ? 'spring_cleanup' : 'fall_cleanup',
    name: label,
    description: `Comprehensive ${season} property cleanup`,
    priceRange: range(cost, 0.82, 1.25),
    frequency: 'once',
    assumptions: [
      `Property area: ~${sqFt.toLocaleString()} sq ft`,
      ...includedItems,
      'All debris hauled away',
    ],
  };
}
