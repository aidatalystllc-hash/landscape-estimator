'use client';

import { useState } from 'react';
import { useSettingsStore } from '@/lib/store/settingsStore';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { showToast, ToastContainer } from '@/components/ui/Toast';

export default function SettingsEditor() {
  const { pricing, updatePricing, resetToDefaults } = useSettingsStore();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    showToast('Settings saved!', 'success');
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm('Reset all pricing to factory defaults?')) {
      resetToDefaults();
      showToast('Pricing reset to defaults', 'info');
    }
  };

  type NestedUpdate = (val: number) => void;

  const field = (label: string, value: number, onUpdate: NestedUpdate, hint?: string) => (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <input
        type="number"
        min={0}
        step={0.01}
        value={value}
        onChange={(e) => onUpdate(parseFloat(e.target.value) || 0)}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green"
      />
      {hint && <p className="text-xs text-gray-400 mt-0.5">{hint}</p>}
    </div>
  );

  return (
    <div className="space-y-5">
      <ToastContainer />

      <div className="flex justify-end gap-3">
        <Button variant="ghost" size="sm" onClick={handleReset}>Reset to Defaults</Button>
        <Button size="sm" onClick={handleSave}>{saved ? '✓ Saved' : 'Save Settings'}</Button>
      </div>

      {/* Labor Rates */}
      <Card>
        <h3 className="font-semibold text-brand-charcoal mb-4">Labor Rates ($/hr)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {field('Standard Labor', pricing.laborRates.standard, (v) => updatePricing({ laborRates: { ...pricing.laborRates, standard: v } }), 'General lawn maintenance')}
          {field('Skilled Labor', pricing.laborRates.skilled, (v) => updatePricing({ laborRates: { ...pricing.laborRates, skilled: v } }), 'Installation work')}
          {field('Equipment Operator', pricing.laborRates.operator, (v) => updatePricing({ laborRates: { ...pricing.laborRates, operator: v } }), 'Heavy equipment')}
        </div>
      </Card>

      {/* Mowing */}
      <Card>
        <h3 className="font-semibold text-brand-charcoal mb-4">Mowing</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {field('Rate per sq ft ($)', pricing.mowing.ratePerSqFt, (v) => updatePricing({ mowing: { ...pricing.mowing, ratePerSqFt: v } }))}
          {field('Residential Minimum ($)', pricing.mowing.minResidential, (v) => updatePricing({ mowing: { ...pricing.mowing, minResidential: v } }))}
          {field('Commercial Minimum ($)', pricing.mowing.minCommercial, (v) => updatePricing({ mowing: { ...pricing.mowing, minCommercial: v } }))}
        </div>
      </Card>

      {/* Lawn Programs */}
      <Card>
        <h3 className="font-semibold text-brand-charcoal mb-4">Lawn Programs (per 1,000 sq ft)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {field('Fertilization ($)', pricing.fertilization.ratePerThousandSqFt, (v) => updatePricing({ fertilization: { ratePerThousandSqFt: v } }))}
          {field('Weed Control ($)', pricing.weedControl.ratePerThousandSqFt, (v) => updatePricing({ weedControl: { ratePerThousandSqFt: v } }))}
          {field('Aeration ($)', pricing.aeration.ratePerThousandSqFt, (v) => updatePricing({ aeration: { ratePerThousandSqFt: v } }))}
          {field('Overseeding ($)', pricing.overseeding.ratePerThousandSqFt, (v) => updatePricing({ overseeding: { ratePerThousandSqFt: v } }))}
        </div>
      </Card>

      {/* Mulch */}
      <Card>
        <h3 className="font-semibold text-brand-charcoal mb-4">Mulch Installation</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {field('Material cost per yard ($)', pricing.mulch.materialPerYard, (v) => updatePricing({ mulch: { ...pricing.mulch, materialPerYard: v } }))}
          {field('Install labor per yard ($)', pricing.mulch.installPerYard, (v) => updatePricing({ mulch: { ...pricing.mulch, installPerYard: v } }))}
          {field('Delivery flat fee ($)', pricing.mulch.deliveryFlat, (v) => updatePricing({ mulch: { ...pricing.mulch, deliveryFlat: v } }))}
        </div>
      </Card>

      {/* Hardscape */}
      <Card>
        <h3 className="font-semibold text-brand-charcoal mb-4">Hardscape (installed $/sq ft or $/lin ft)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {field('Concrete Pavers ($/sf)', pricing.patio.concretePavers, (v) => updatePricing({ patio: { ...pricing.patio, concretePavers: v } }))}
          {field('Bluestone ($/sf)', pricing.patio.bluestone, (v) => updatePricing({ patio: { ...pricing.patio, bluestone: v } }))}
          {field('Concrete ($/sf)', pricing.patio.concrete, (v) => updatePricing({ patio: { ...pricing.patio, concrete: v } }))}
          {field('Brick Pavers ($/sf)', pricing.patio.brick, (v) => updatePricing({ patio: { ...pricing.patio, brick: v } }))}
          {field('Retaining Wall ($/lf)', pricing.retainingWall.ratePerLinFt, (v) => updatePricing({ retainingWall: { ratePerLinFt: v } }))}
          {field('Sod Material ($/sf)', pricing.sod.ratePerSqFt, (v) => updatePricing({ sod: { ...pricing.sod, ratePerSqFt: v } }))}
          {field('Sod Prep/Install ($/sf)', pricing.sod.prepRatePerSqFt, (v) => updatePricing({ sod: { ...pricing.sod, prepRatePerSqFt: v } }))}
        </div>
      </Card>

      {/* Shrubs / Seasonal */}
      <Card>
        <h3 className="font-semibold text-brand-charcoal mb-4">Shrubs &amp; Seasonal Cleanup</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {field('Per shrub ($)', pricing.shrubTrimming.perShrub, (v) => updatePricing({ shrubTrimming: { ...pricing.shrubTrimming, perShrub: v } }))}
          {field('Shrub minimum ($)', pricing.shrubTrimming.minimum, (v) => updatePricing({ shrubTrimming: { ...pricing.shrubTrimming, minimum: v } }))}
          {field('Leaf removal per 1k sf ($)', pricing.leafRemoval.ratePerThousandSqFt, (v) => updatePricing({ leafRemoval: { ratePerThousandSqFt: v } }))}
          {field('Seasonal cleanup per 1k sf ($)', pricing.seasonalCleanup.ratePerThousandSqFt, (v) => updatePricing({ seasonalCleanup: { ...pricing.seasonalCleanup, ratePerThousandSqFt: v } }))}
          {field('Seasonal cleanup minimum ($)', pricing.seasonalCleanup.minimum, (v) => updatePricing({ seasonalCleanup: { ...pricing.seasonalCleanup, minimum: v } }))}
        </div>
      </Card>

      {/* Travel & Markup */}
      <Card>
        <h3 className="font-semibold text-brand-charcoal mb-4">Travel &amp; Markup</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {field('Free travel radius (miles)', pricing.travel.freeWithinMiles, (v) => updatePricing({ travel: { ...pricing.travel, freeWithinMiles: v } }))}
          {field('Rate over radius ($/mile)', pricing.travel.ratePerMileOver, (v) => updatePricing({ travel: { ...pricing.travel, ratePerMileOver: v } }))}
          {field('Materials markup (multiplier)', pricing.markup.materials, (v) => updatePricing({ markup: { ...pricing.markup, materials: v } }), 'e.g. 1.25 = 25% markup')}
          {field('Equipment markup (multiplier)', pricing.markup.equipment, (v) => updatePricing({ markup: { ...pricing.markup, equipment: v } }))}
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="ghost" size="sm" onClick={handleReset}>Reset to Defaults</Button>
        <Button size="sm" onClick={handleSave}>{saved ? '✓ Saved' : 'Save Settings'}</Button>
      </div>
    </div>
  );
}
