import Link from 'next/link';

const services = [
  {
    icon: '🌿',
    title: 'Lawn Maintenance',
    description: 'Weekly or bi-weekly mowing, edging, trimming, and lawn care programs to keep your property looking sharp all season.',
    href: '/estimate/maintenance',
    tag: 'Recurring',
    tagColor: 'bg-green-100 text-green-700',
    items: ['Mowing & Edging', 'Fertilization', 'Weed Control', 'Aeration & Seeding'],
  },
  {
    icon: '🧱',
    title: 'Landscape Installation',
    description: 'Transform your outdoor space with patios, retaining walls, sod, and garden beds installed by experienced crews.',
    href: '/estimate/installation',
    tag: 'Project',
    tagColor: 'bg-blue-100 text-blue-700',
    items: ['Patios & Walkways', 'Retaining Walls', 'Sod Installation', 'Garden Beds'],
  },
  {
    icon: '🌸',
    title: 'One-Time Services',
    description: 'Seasonal cleanups, mulch installation, leaf removal, and other one-time services to refresh your property.',
    href: '/estimate/onetime',
    tag: 'On-Demand',
    tagColor: 'bg-orange-100 text-orange-700',
    items: ['Spring / Fall Cleanup', 'Mulch Installation', 'Leaf Removal', 'Shrub Trimming'],
  },
];

export default function ServiceCards() {
  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-brand-green font-semibold text-sm uppercase tracking-wide mb-2">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal">
            Full-Service Outdoor Care
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            From weekly lawn maintenance to full landscape installations — one company for every outdoor need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((svc) => (
            <div
              key={svc.href}
              className="group rounded-2xl border border-gray-100 hover:border-brand-green bg-white hover:shadow-card-lg transition-all duration-200 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{svc.icon}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${svc.tagColor}`}>
                    {svc.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-brand-charcoal mb-2">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{svc.description}</p>
                <ul className="space-y-1.5 mb-6">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-brand-green shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-6 pb-6">
                <Link
                  href={svc.href}
                  className="block w-full text-center bg-brand-charcoal group-hover:bg-brand-green text-white py-2.5 rounded-lg font-semibold text-sm transition-colors duration-200"
                >
                  Get Estimate →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
