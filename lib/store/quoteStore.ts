import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Quote, LineItem, QuoteStatus } from '@/lib/pricing/types';
import { SEED_QUOTES } from '@/data/seedQuotes';
import { safeGetItem, safeSetItem } from '@/lib/utils/storage';

interface QuoteStore {
  quotes: Quote[];
  seeded: boolean;
  addQuote: (quote: Quote) => void;
  updateQuote: (id: string, updates: Partial<Quote>) => void;
  deleteQuote: (id: string) => void;
  setStatus: (id: string, status: QuoteStatus) => void;
  getQuote: (id: string) => Quote | undefined;
  seedIfEmpty: () => void;
}

function generateId(): string {
  return 'quote-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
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

export const useQuoteStore = create<QuoteStore>()(
  persist(
    (set, get) => ({
      quotes: [],
      seeded: false,

      addQuote: (quote) =>
        set((state) => ({
          quotes: [{ ...quote, id: generateId() }, ...state.quotes],
        })),

      updateQuote: (id, updates) =>
        set((state) => ({
          quotes: state.quotes.map((q) =>
            q.id === id ? { ...q, ...updates, updatedAt: new Date().toISOString() } : q
          ),
        })),

      deleteQuote: (id) =>
        set((state) => ({
          quotes: state.quotes.filter((q) => q.id !== id),
        })),

      setStatus: (id, status) =>
        set((state) => ({
          quotes: state.quotes.map((q) =>
            q.id === id ? { ...q, status, updatedAt: new Date().toISOString() } : q
          ),
        })),

      getQuote: (id) => get().quotes.find((q) => q.id === id),

      seedIfEmpty: () => {
        const state = get();
        if (!state.seeded && state.quotes.length === 0) {
          set({ quotes: SEED_QUOTES, seeded: true });
        }
      },
    }),
    {
      name: 'greenline-quotes',
      storage: createJSONStorage(() => storage),
    }
  )
);

export function createEmptyQuote(): Quote {
  const now = new Date().toISOString();
  return {
    id: '',
    title: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    customerAddress: '',
    status: 'draft',
    createdAt: now,
    updatedAt: now,
    lineItems: [],
    subtotal: 0,
    laborTotal: 0,
    materialsTotal: 0,
    equipmentTotal: 0,
    travelCharge: 0,
    contingencyPct: 0,
    contingencyAmount: 0,
    taxRate: 0,
    taxAmount: 0,
    grandTotal: 0,
    grossMarginPct: 0,
    notes: '',
    validUntil: '',
    terms: 'Payment due within 30 days of service.',
  };
}

export function recalcQuoteTotals(
  lineItems: LineItem[],
  travelCharge: number,
  contingencyPct: number,
  taxRate: number
): Pick<Quote, 'subtotal' | 'laborTotal' | 'materialsTotal' | 'equipmentTotal' | 'contingencyAmount' | 'taxAmount' | 'grandTotal' | 'grossMarginPct'> {
  let subtotal = 0;
  let laborTotal = 0;
  let materialsTotal = 0;
  let equipmentTotal = 0;

  for (const item of lineItems) {
    const lineTotal = (item.quantity ?? 0) * (item.unitPrice ?? 0);
    subtotal += lineTotal;
    if (item.type === 'labor') laborTotal += lineTotal;
    else if (item.type === 'material') materialsTotal += lineTotal;
    else if (item.type === 'equipment') equipmentTotal += lineTotal;
  }

  const travel = travelCharge ?? 0;
  const baseBeforeContingency = subtotal + travel;
  const contingencyAmount = baseBeforeContingency * ((contingencyPct ?? 0) / 100);
  const beforeTax = baseBeforeContingency + contingencyAmount;
  const taxAmount = beforeTax * ((taxRate ?? 0) / 100);
  const grandTotal = beforeTax + taxAmount;

  // Rough gross margin: (revenue - direct costs) / revenue
  // Assume ~60% of labor is direct cost, materials at face value
  const directCost = laborTotal * 0.6 + materialsTotal + equipmentTotal * 0.8;
  const grossMarginPct = grandTotal > 0 ? Math.round(((grandTotal - directCost) / grandTotal) * 100) : 0;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    laborTotal: Math.round(laborTotal * 100) / 100,
    materialsTotal: Math.round(materialsTotal * 100) / 100,
    equipmentTotal: Math.round(equipmentTotal * 100) / 100,
    contingencyAmount: Math.round(contingencyAmount * 100) / 100,
    taxAmount: Math.round(taxAmount * 100) / 100,
    grandTotal: Math.round(grandTotal * 100) / 100,
    grossMarginPct,
  };
}
