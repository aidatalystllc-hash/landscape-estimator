import type { EstimateInput, EstimateResult, EstimateLineItem, PriceRange } from './types';
import { DEFAULT_PRICING_CONFIG } from './config';
import {
  calculateMowing,
  calculateFertilization,
  calculateWeedControl,
  calculateAeration,
  calculateOverseeding,
  calculateShrubTrimming,
  calculateLeafRemoval,
} from './maintenance';
import {
  calculateMulchInstall,
  calculateSodInstall,
  calculatePatioInstall,
  calculateRetainingWall,
  calculateGardenBeds,
  calculateSeasonalCleanup,
} from './installation';

function sumRanges(items: EstimateLineItem[]): PriceRange {
  return items.reduce(
    (acc, item) => ({
      low: acc.low + item.priceRange.low,
      expected: acc.expected + item.priceRange.expected,
      high: acc.high + item.priceRange.high,
    }),
    { low: 0, expected: 0, high: 0 }
  );
}

function calcTravelCharge(distanceMiles: number): number {
  const config = DEFAULT_PRICING_CONFIG;
  const extra = distanceMiles - config.travel.freeWithinMiles;
  if (extra <= 0) return 0;
  return Math.round(extra * config.travel.ratePerMileOver * 100) / 100;
}

function determineConfidence(
  input: EstimateInput
): { confidence: 'high' | 'medium' | 'low'; reason: string } {
  const { propertyDetails, selectedServices } = input;
  if (!propertyDetails.lawnArea || propertyDetails.lawnArea <= 0) {
    return { confidence: 'low', reason: 'Lawn area not specified' };
  }
  const hasInstallation = selectedServices.some((s) =>
    ['patio', 'retaining_wall', 'sod_install', 'garden_beds', 'irrigation'].includes(s.serviceId)
  );
  if (hasInstallation) {
    return {
      confidence: 'medium',
      reason: 'Installation projects vary significantly based on site conditions and final design.',
    };
  }
  if (selectedServices.length >= 2) {
    return { confidence: 'high', reason: 'Estimate based on typical costs for your property size.' };
  }
  return { confidence: 'high', reason: 'Estimate based on standard pricing for your area.' };
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const { type, propertyDetails, selectedServices } = input;
  const config = DEFAULT_PRICING_CONFIG;
  const lineItems: EstimateLineItem[] = [];
  const globalAssumptions: string[] = [];
  const included: string[] = [];

  for (const selection of selectedServices) {
    switch (selection.serviceId) {
      case 'mowing':
        lineItems.push(calculateMowing(config, propertyDetails, selection));
        included.push('Mow, edge, trim, and blow — every visit');
        break;
      case 'fertilization':
        lineItems.push(calculateFertilization(config, propertyDetails));
        included.push('Slow-release granular fertilizer');
        break;
      case 'weed_control':
        lineItems.push(calculateWeedControl(config, propertyDetails));
        included.push('Pre and post-emergent weed treatments');
        break;
      case 'aeration':
        lineItems.push(calculateAeration(config, propertyDetails));
        included.push('Core aeration — reduces compaction');
        break;
      case 'overseeding':
        lineItems.push(calculateOverseeding(config, propertyDetails));
        included.push('Premium seed blend + starter fertilizer');
        break;
      case 'shrub_trimming':
        lineItems.push(calculateShrubTrimming(config, propertyDetails, selection));
        included.push('Shrub shaping and debris removal');
        break;
      case 'leaf_removal':
        lineItems.push(calculateLeafRemoval(config, propertyDetails));
        included.push('Leaf blowing, collection, and haul-away');
        break;
      case 'mulch_install':
        lineItems.push(calculateMulchInstall(config, propertyDetails, selection));
        included.push('Premium hardwood mulch supply and installation');
        break;
      case 'sod_install':
        lineItems.push(calculateSodInstall(config, propertyDetails, selection));
        included.push('Site prep, sod delivery, and installation');
        break;
      case 'patio':
        lineItems.push(calculatePatioInstall(config, propertyDetails, selection));
        included.push('Patio design, base prep, and installation');
        break;
      case 'retaining_wall':
        lineItems.push(calculateRetainingWall(config, propertyDetails, selection));
        included.push('Retaining wall block, drainage, and installation');
        break;
      case 'garden_beds':
        lineItems.push(calculateGardenBeds(config, propertyDetails, selection));
        included.push('Bed edging, soil prep, and amendment');
        break;
      case 'spring_cleanup':
        lineItems.push(calculateSeasonalCleanup(config, propertyDetails, selection, 'spring'));
        included.push('Spring cleanup — debris, edging, first mow');
        break;
      case 'fall_cleanup':
        lineItems.push(calculateSeasonalCleanup(config, propertyDetails, selection, 'fall'));
        included.push('Fall cleanup — leaves, trim, winter prep');
        break;
      default:
        break;
    }
  }

  const travelCharge = calcTravelCharge(propertyDetails.distanceMiles ?? 0);

  if (travelCharge > 0) {
    globalAssumptions.push(
      `Travel surcharge of $${travelCharge.toFixed(2)}/visit (${propertyDetails.distanceMiles} miles from our office)`
    );
  }

  globalAssumptions.push(
    `Property type: ${propertyDetails.propertyType}`,
    `Property condition: ${propertyDetails.condition}`
  );

  const subtotals = sumRanges(lineItems);
  const total: PriceRange = {
    low: Math.round((subtotals.low + travelCharge) * 100) / 100,
    expected: Math.round((subtotals.expected + travelCharge) * 100) / 100,
    high: Math.round((subtotals.high + travelCharge) * 100) / 100,
  };

  const allAssumptions = [
    ...globalAssumptions,
    ...lineItems.flatMap((li) => li.assumptions),
  ];

  const { confidence, reason } = determineConfidence(input);

  const recurring = type === 'maintenance';
  const periodLabel = type === 'maintenance' ? 'per visit' : undefined;

  return {
    type,
    total,
    lineItems,
    assumptions: allAssumptions,
    included,
    confidence,
    confidenceReason: reason,
    travelCharge,
    recurring,
    periodLabel,
  };
}
