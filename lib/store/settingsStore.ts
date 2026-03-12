import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { PricingConfig } from '@/lib/pricing/types';
import { DEFAULT_PRICING_CONFIG } from '@/lib/pricing/config';
import { safeGetItem, safeSetItem } from '@/lib/utils/storage';

interface SettingsStore {
  pricing: PricingConfig;
  updatePricing: (updates: Partial<PricingConfig>) => void;
  resetToDefaults: () => void;
}

const storage = {
  getItem: (name: string) => {
    const val = safeGetItem(name);
    return val ? JSON.parse(val) : null;
  },
  setItem: (name: string, value: unknown) => {
    safeSetItem(name, JSON.stringify(value));
  },
  removeItem: (name: string) => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(name);
    }
  },
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      pricing: DEFAULT_PRICING_CONFIG,

      updatePricing: (updates) =>
        set((state) => ({
          pricing: deepMerge(state.pricing, updates) as PricingConfig,
        })),

      resetToDefaults: () => set({ pricing: DEFAULT_PRICING_CONFIG }),
    }),
    {
      name: 'greenline-settings',
      storage: createJSONStorage(() => storage),
    }
  )
);

function deepMerge<T extends object>(target: T, source: Partial<T>): T {
  const result = { ...target };
  for (const key of Object.keys(source) as (keyof T)[]) {
    const srcVal = source[key];
    const tgtVal = target[key];
    if (
      srcVal !== null &&
      typeof srcVal === 'object' &&
      !Array.isArray(srcVal) &&
      tgtVal !== null &&
      typeof tgtVal === 'object'
    ) {
      result[key] = deepMerge(tgtVal as object, srcVal as object) as T[keyof T];
    } else if (srcVal !== undefined) {
      result[key] = srcVal as T[keyof T];
    }
  }
  return result;
}
