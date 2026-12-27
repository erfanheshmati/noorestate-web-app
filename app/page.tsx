import HeroSection from '@/components/home/hero-section';
import StatisticsBar from '@/components/shared/statistics-bar';
import PropertiesSection from '@/components/home/properties-section';
import NeighborhoodsSection from '@/components/home/neighborhoods-section';
import ServicesSection from '@/components/home/services-section';

export default function HomePage() {
  return (
    <main className='min-h-screen overflow-hidden bg-background'>
      <HeroSection />
      <StatisticsBar />
      <PropertiesSection />
      <NeighborhoodsSection />
      <ServicesSection />
    </main>
  );
}
