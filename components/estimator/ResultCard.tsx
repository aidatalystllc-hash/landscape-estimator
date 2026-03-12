'use client';

import { useState } from 'react';
import { formatCurrency } from '@/lib/utils/currency';
import { exportEstimatePDF } from '@/lib/utils/pdf';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import ConfidenceBadge from './ConfidenceBadge';
import AssumptionsList from './AssumptionsList';
import type { EstimateResult, ContactInfo, PropertyDetails, ServiceSelection, EstimateType } from '@/lib/pricing/types';
import { COMPANY } from '@/data/company';

interface Props {
  result: EstimateResult;
  contact: ContactInfo;
  propertyDetails: PropertyDetails;
  selectedServices: ServiceSelection[];
  estimateType: EstimateType;
}

export default function ResultCard({ result, contact, propertyDetails, selectedServices, estimateType }: Props) {
  const [exporting, setExporting] = useState(false);

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      await exportEstimatePDF(result, contact, propertyDetails, selectedServices);
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Main estimate card */}
      <Card className="overflow-hidden">
        <div className="bg-brand-charcoal -mx-5 -mt-5 px-6 py-5 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-white font-bold text-lg">Your Estimate</h2>
            <ConfidenceBadge confidence={result.confidence} />
          </div>
          <p className="text-gray-400 text-xs">{result.confidenceReason}</p>
        </div>

        {/* Price range */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-500 mb-1 font-medium">Low</p>
            <p className="text-xl font-bold text-gray-600">{formatCurrency(result.total.low)}</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-xl border-2 border-brand-green">
            <p className="text-xs text-brand-green font-semibold mb-1">Expected</p>
            <p className="text-2xl font-extrabold text-brand-green">{formatCurrency(result.total.expected)}</p>
            {result.periodLabel && (
              <p className="text-xs text-gray-400 mt-0.5">{result.periodLabel}</p>
            )}
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-500 mb-1 font-medium">High</p>
            <p className="text-xl font-bold text-gray-600">{formatCurrency(result.total.high)}</p>
          </div>
        </div>

        {/* Line items */}
        {result.lineItems.length > 0 && (
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Service Breakdown</h3>
            <div className="space-y-2">
              {result.lineItems.map((item) => (
                <div key={item.serviceId} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-brand-charcoal">{item.name}</p>
                    <p className="text-xs text-gray-400">{item.description}</p>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <p className="text-sm font-semibold text-brand-charcoal">
                      {formatCurrency(item.priceRange.expected)}
                    </p>
                    <p className="text-xs text-gray-400">
                      {formatCurrency(item.priceRange.low)}–{formatCurrency(item.priceRange.high)}
                    </p>
                  </div>
                </div>
              ))}
              {result.travelCharge > 0 && (
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                  <p className="text-sm text-gray-500 italic">Travel surcharge</p>
                  <p className="text-sm font-medium text-gray-600">{formatCurrency(result.travelCharge)}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* What's included */}
        {result.included.length > 0 && (
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">What&apos;s Included</h3>
            <ul className="space-y-1.5">
              {result.included.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-brand-green shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* PDF Export */}
        <Button
          onClick={handleExportPDF}
          loading={exporting}
          variant="outline"
          fullWidth
          className="mb-3"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download PDF Estimate
        </Button>

        {/* Contact CTA */}
        <a
          href={`tel:${COMPANY.phone}`}
          className="flex items-center justify-center gap-2 bg-brand-green text-white w-full py-3 rounded-lg font-semibold text-sm hover:bg-green-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call to Schedule: {COMPANY.phone}
        </a>
      </Card>

      {/* Assumptions */}
      <AssumptionsList assumptions={result.assumptions} />

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <p className="text-xs text-yellow-800 leading-relaxed">
          <span className="font-semibold">Disclaimer: </span>
          {COMPANY.estimateDisclaimer}
        </p>
      </div>
    </div>
  );
}
