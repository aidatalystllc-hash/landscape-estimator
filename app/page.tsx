import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/marketing/Hero';
import ServiceCards from '@/components/marketing/ServiceCards';
import WhyUs from '@/components/marketing/WhyUs';
import FAQ from '@/components/marketing/FAQ';
import ContactCTA from '@/components/marketing/ContactCTA';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServiceCards />
        <WhyUs />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
