import AccessGate from '@/components/internal/AccessGate';
import InternalNav from '@/components/layout/InternalNav';
import SettingsEditor from '@/components/internal/SettingsEditor';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing Settings',
};

export default function SettingsPage() {
  return (
    <AccessGate>
      <div className="min-h-screen bg-gray-50">
        <InternalNav />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-brand-charcoal">Pricing Settings</h1>
            <p className="text-gray-500 text-sm mt-1">
              Adjust your default pricing rates. Changes are saved immediately and apply to new estimates.
            </p>
          </div>
          <SettingsEditor />
        </main>
      </div>
    </AccessGate>
  );
}
