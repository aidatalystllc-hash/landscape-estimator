import { create } from 'zustand';
import type { EstimateType, PropertyDetails, ServiceSelection, ContactInfo } from '@/lib/pricing/types';

interface EstimatorState {
  estimateType: EstimateType;
  propertyDetails: PropertyDetails;
  selectedServices: ServiceSelection[];
  contact: ContactInfo;
  setEstimateType: (type: EstimateType) => void;
  setPropertyDetails: (details: Partial<PropertyDetails>) => void;
  setSelectedServices: (services: ServiceSelection[]) => void;
  addService: (service: ServiceSelection) => void;
  removeService: (serviceId: string) => void;
  updateServiceDetails: (serviceId: string, details: Record<string, string | number | boolean>) => void;
  setContact: (contact: Partial<ContactInfo>) => void;
  reset: () => void;
}

const DEFAULT_PROPERTY: PropertyDetails = {
  propertyType: 'residential',
  lawnArea: 0,
  lotSize: 0,
  condition: 'good',
  distanceMiles: 5,
  numberOfShrubs: 0,
  hasIrrigation: false,
};

const DEFAULT_CONTACT: ContactInfo = {
  name: '',
  email: '',
  phone: '',
  address: '',
};

export const useEstimatorStore = create<EstimatorState>((set) => ({
  estimateType: 'maintenance',
  propertyDetails: DEFAULT_PROPERTY,
  selectedServices: [],
  contact: DEFAULT_CONTACT,

  setEstimateType: (type) => set({ estimateType: type }),

  setPropertyDetails: (details) =>
    set((state) => ({
      propertyDetails: { ...state.propertyDetails, ...details },
    })),

  setSelectedServices: (services) => set({ selectedServices: services }),

  addService: (service) =>
    set((state) => {
      const existing = state.selectedServices.find((s) => s.serviceId === service.serviceId);
      if (existing) {
        return {
          selectedServices: state.selectedServices.map((s) =>
            s.serviceId === service.serviceId ? { ...s, ...service } : s
          ),
        };
      }
      return { selectedServices: [...state.selectedServices, service] };
    }),

  removeService: (serviceId) =>
    set((state) => ({
      selectedServices: state.selectedServices.filter((s) => s.serviceId !== serviceId),
    })),

  updateServiceDetails: (serviceId, details) =>
    set((state) => ({
      selectedServices: state.selectedServices.map((s) =>
        s.serviceId === serviceId ? { ...s, details: { ...s.details, ...details } } : s
      ),
    })),

  setContact: (contact) =>
    set((state) => ({
      contact: { ...state.contact, ...contact },
    })),

  reset: () =>
    set({
      estimateType: 'maintenance',
      propertyDetails: DEFAULT_PROPERTY,
      selectedServices: [],
      contact: DEFAULT_CONTACT,
    }),
}));
