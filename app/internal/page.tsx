import AccessGate from '@/components/internal/AccessGate';
import InternalDashboard from './InternalDashboard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Internal Dashboard',
  description: 'Greenline Outdoor Co. sales dashboard',
};

export default function InternalPage() {
  return (
    <AccessGate>
      <InternalDashboard />
    </AccessGate>
  );
}
