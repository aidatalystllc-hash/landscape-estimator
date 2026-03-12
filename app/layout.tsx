import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Greenline Outdoor Co. | Landscaping Estimates',
    template: '%s | Greenline Outdoor Co.',
  },
  description:
    'Get an instant landscaping estimate for your property. Lawn care, mulch, patios, retaining walls, and more from Greenline Outdoor Co.',
  keywords: ['landscaping', 'lawn care', 'estimate', 'outdoor services', 'mulch', 'patio'],
  authors: [{ name: 'Greenline Outdoor Co.' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Greenline Outdoor Co.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-brand-bg text-brand-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
