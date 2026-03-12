import type { PricingConfig } from './types';

export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  laborRates: {
    standard: 50,   // $/hr - general labor
    skilled: 60,    // $/hr - skilled install labor
    operator: 65,   // $/hr - equipment operator
  },
  mowing: {
    ratePerSqFt: 0.008,
    minResidential: 45,
    minCommercial: 80,
  },
  fertilization: {
    ratePerThousandSqFt: 10,
  },
  weedControl: {
    ratePerThousandSqFt: 9,
  },
  aeration: {
    ratePerThousandSqFt: 15,
  },
  overseeding: {
    ratePerThousandSqFt: 20,
  },
  mulch: {
    materialPerYard: 55,  // cost of mulch per cubic yard
    installPerYard: 35,   // labor to spread per yard
    deliveryFlat: 75,     // delivery charge
  },
  sod: {
    ratePerSqFt: 0.65,      // material cost per sq ft
    prepRatePerSqFt: 0.40,  // prep & install labor per sq ft
  },
  patio: {
    concretePavers: 22,  // per sq ft installed
    bluestone: 30,
    concrete: 14,
    brick: 26,
  },
  retainingWall: {
    ratePerLinFt: 65,  // per linear foot installed (average height ~3ft)
  },
  shrubTrimming: {
    perShrub: 8,
    minimum: 85,
  },
  leafRemoval: {
    ratePerThousandSqFt: 40,
  },
  seasonalCleanup: {
    ratePerThousandSqFt: 35,
    minimum: 150,
  },
  travel: {
    freeWithinMiles: 15,
    ratePerMileOver: 1.5,
  },
  markup: {
    materials: 1.25,
    equipment: 1.15,
  },
};
