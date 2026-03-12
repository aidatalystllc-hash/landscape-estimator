export type EstimateType = 'maintenance' | 'installation' | 'onetime';
export type PropertyType = 'residential' | 'commercial' | 'hoa';
export type PropertyCondition = 'good' | 'fair' | 'poor';
export type ServiceFrequency = 'weekly' | 'biweekly' | 'monthly' | 'once';
export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'declined' | 'archived';
export type LineItemType = 'service' | 'labor' | 'material' | 'equipment';
export type PatioMaterial = 'concrete_pavers' | 'bluestone' | 'concrete' | 'brick';

export interface PropertyDetails {
  propertyType: PropertyType;
  lawnArea: number; // sq ft
  lotSize: number; // sq ft
  condition: PropertyCondition;
  distanceMiles: number;
  numberOfShrubs?: number;
  hasIrrigation?: boolean;
}

export interface ServiceSelection {
  serviceId: string;
  frequency?: ServiceFrequency;
  quantity?: number;
  details?: Record<string, string | number | boolean>;
}

export interface EstimateInput {
  type: EstimateType;
  propertyDetails: PropertyDetails;
  selectedServices: ServiceSelection[];
}

export interface PriceRange {
  low: number;
  expected: number;
  high: number;
}

export interface EstimateLineItem {
  serviceId: string;
  name: string;
  description: string;
  priceRange: PriceRange;
  frequency?: ServiceFrequency;
  assumptions: string[];
}

export interface EstimateResult {
  type: EstimateType;
  total: PriceRange;
  lineItems: EstimateLineItem[];
  assumptions: string[];
  included: string[];
  confidence: 'high' | 'medium' | 'low';
  confidenceReason: string;
  travelCharge: number;
  recurring?: boolean;
  periodLabel?: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  type: LineItemType;
  laborHours: number;
  laborRate: number;
}

export interface Quote {
  id: string;
  title: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  status: QuoteStatus;
  createdAt: string;
  updatedAt: string;
  lineItems: LineItem[];
  subtotal: number;
  laborTotal: number;
  materialsTotal: number;
  equipmentTotal: number;
  travelCharge: number;
  contingencyPct: number;
  contingencyAmount: number;
  taxRate: number;
  taxAmount: number;
  grandTotal: number;
  grossMarginPct: number;
  notes: string;
  validUntil: string;
  terms: string;
}

export interface PricingConfig {
  laborRates: {
    standard: number; // $/hr
    skilled: number; // $/hr
    operator: number; // $/hr (equipment operator)
  };
  mowing: {
    ratePerSqFt: number;
    minResidential: number;
    minCommercial: number;
  };
  fertilization: {
    ratePerThousandSqFt: number;
  };
  weedControl: {
    ratePerThousandSqFt: number;
  };
  aeration: {
    ratePerThousandSqFt: number;
  };
  overseeding: {
    ratePerThousandSqFt: number;
  };
  mulch: {
    materialPerYard: number;
    installPerYard: number;
    deliveryFlat: number;
  };
  sod: {
    ratePerSqFt: number;
    prepRatePerSqFt: number;
  };
  patio: {
    concretePavers: number; // per sq ft installed
    bluestone: number;
    concrete: number;
    brick: number;
  };
  retainingWall: {
    ratePerLinFt: number;
  };
  shrubTrimming: {
    perShrub: number;
    minimum: number;
  };
  leafRemoval: {
    ratePerThousandSqFt: number;
  };
  seasonalCleanup: {
    ratePerThousandSqFt: number;
    minimum: number;
  };
  travel: {
    freeWithinMiles: number;
    ratePerMileOver: number;
  };
  markup: {
    materials: number; // multiplier e.g. 1.25
    equipment: number;
  };
}

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}
