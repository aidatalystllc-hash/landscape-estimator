'use client';

import { useEstimatorStore } from '@/lib/store/estimatorStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import type { EstimateType } from '@/lib/pricing/types';

interface Props {
  type: EstimateType;
  onNext: () => void;
  onBack: () => void;
}

export default function DetailsStep({ type: _type, onNext, onBack }: Props) {
  const { selectedServices, updateServiceDetails } = useEstimatorStore();

  const hasMulch = selectedServices.some((s) => s.serviceId === 'mulch_install');
  const hasSod = selectedServices.some((s) => s.serviceId === 'sod_install');
  const hasPatio = selectedServices.some((s) => s.serviceId === 'patio');
  const hasWall = selectedServices.some((s) => s.serviceId === 'retaining_wall');
  const hasShrubs = selectedServices.some((s) => s.serviceId === 'shrub_trimming');
  const hasGardenBeds = selectedServices.some((s) => s.serviceId === 'garden_beds');

  const getMulchService = () => selectedServices.find((s) => s.serviceId === 'mulch_install');
  const getSodService = () => selectedServices.find((s) => s.serviceId === 'sod_install');
  const getPatioService = () => selectedServices.find((s) => s.serviceId === 'patio');
  const getWallService = () => selectedServices.find((s) => s.serviceId === 'retaining_wall');
  const getShrubService = () => selectedServices.find((s) => s.serviceId === 'shrub_trimming');
  const getGardenService = () => selectedServices.find((s) => s.serviceId === 'garden_beds');

  const hasAnyDetails = hasMulch || hasSod || hasPatio || hasWall || hasShrubs || hasGardenBeds;

  if (!hasAnyDetails) {
    return (
      <div className="space-y-5">
        <Card>
          <div className="text-center py-6">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-bold text-lg text-brand-charcoal mb-1">Looking Good!</h2>
            <p className="text-sm text-gray-500">
              We have everything we need to generate your estimate. Click Continue to add your contact info.
            </p>
          </div>
        </Card>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={onBack} className="flex-1">← Back</Button>
          <Button onClick={onNext} className="flex-2 flex-grow-[2]">Continue →</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Card>
        <h2 className="font-bold text-lg text-brand-charcoal mb-1">Service Details</h2>
        <p className="text-sm text-gray-500 mb-5">Help us give you a more accurate estimate by providing a few more specifics.</p>

        <div className="space-y-6">
          {/* Mulch */}
          {hasMulch && (
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🟫</span>
                <h3 className="font-semibold text-brand-charcoal">Mulch Installation</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Estimated cubic yards"
                  type="number"
                  min={1}
                  max={100}
                  value={String(getMulchService()?.details?.yards ?? '')}
                  onChange={(e) => updateServiceDetails('mulch_install', { yards: parseFloat(e.target.value) || 0 })}
                  placeholder="e.g. 8"
                  hint="1 yard covers ~100 sq ft at 3-inch depth"
                />
                <Select
                  label="Mulch type"
                  options={[
                    { value: 'hardwood_dark', label: 'Dark Brown Hardwood' },
                    { value: 'hardwood_natural', label: 'Natural Brown Hardwood' },
                    { value: 'cedar', label: 'Cedar Mulch' },
                    { value: 'pine_bark', label: 'Pine Bark Nuggets' },
                  ]}
                  value={String(getMulchService()?.details?.mulchType ?? 'hardwood_dark')}
                  onChange={(e) => updateServiceDetails('mulch_install', { mulchType: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Sod */}
          {hasSod && (
            <div className="p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🟩</span>
                <h3 className="font-semibold text-brand-charcoal">Sod Installation</h3>
              </div>
              <Input
                label="Area to sod (sq ft)"
                type="number"
                min={100}
                value={String(getSodService()?.details?.sqFt ?? '')}
                onChange={(e) => updateServiceDetails('sod_install', { sqFt: parseFloat(e.target.value) || 0 })}
                placeholder="e.g. 2000"
                hint="Leave blank to use your lawn area from step 1"
              />
            </div>
          )}

          {/* Patio */}
          {hasPatio && (
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🧱</span>
                <h3 className="font-semibold text-brand-charcoal">Patio / Walkway</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Area (sq ft)"
                  type="number"
                  min={50}
                  value={String(getPatioService()?.details?.sqFt ?? '')}
                  onChange={(e) => updateServiceDetails('patio', { sqFt: parseFloat(e.target.value) || 0 })}
                  placeholder="e.g. 300"
                />
                <Select
                  label="Material"
                  options={[
                    { value: 'concrete_pavers', label: 'Concrete Pavers ($22/sf)' },
                    { value: 'bluestone', label: 'Bluestone ($30/sf)' },
                    { value: 'concrete', label: 'Poured Concrete ($14/sf)' },
                    { value: 'brick', label: 'Brick Pavers ($26/sf)' },
                  ]}
                  value={String(getPatioService()?.details?.material ?? 'concrete_pavers')}
                  onChange={(e) => updateServiceDetails('patio', { material: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Retaining Wall */}
          {hasWall && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🏗️</span>
                <h3 className="font-semibold text-brand-charcoal">Retaining Wall</h3>
              </div>
              <Input
                label="Length (linear feet)"
                type="number"
                min={5}
                value={String(getWallService()?.details?.linearFeet ?? '')}
                onChange={(e) => updateServiceDetails('retaining_wall', { linearFeet: parseFloat(e.target.value) || 0 })}
                placeholder="e.g. 40"
                hint="Estimated at ~3 ft height. Taller walls may require engineering."
              />
            </div>
          )}

          {/* Shrubs */}
          {hasShrubs && (
            <div className="p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">✂️</span>
                <h3 className="font-semibold text-brand-charcoal">Shrub Trimming</h3>
              </div>
              <Input
                label="Number of shrubs / hedges"
                type="number"
                min={1}
                max={200}
                value={String(getShrubService()?.details?.shrubCount ?? '')}
                onChange={(e) => updateServiceDetails('shrub_trimming', { shrubCount: parseFloat(e.target.value) || 0 })}
                placeholder="e.g. 15"
              />
            </div>
          )}

          {/* Garden Beds */}
          {hasGardenBeds && (
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🌺</span>
                <h3 className="font-semibold text-brand-charcoal">Garden Bed Installation</h3>
              </div>
              <Input
                label="Total bed area (sq ft)"
                type="number"
                min={10}
                value={String(getGardenService()?.details?.sqFt ?? '')}
                onChange={(e) => updateServiceDetails('garden_beds', { sqFt: parseFloat(e.target.value) || 0 })}
                placeholder="e.g. 200"
              />
            </div>
          )}
        </div>
      </Card>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onBack} className="flex-1">← Back</Button>
        <Button onClick={onNext} className="flex-2 flex-grow-[2]">Continue →</Button>
      </div>
    </div>
  );
}
