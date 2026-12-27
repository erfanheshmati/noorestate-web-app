import SectionHeading from './section-heading';
import PropertiesSlider from '@/components/shared/properties-slider';
import { homePageData } from '../../lib/constants';
import { propertiesData } from '@/lib/data';

export default function PropertiesSection() {
  const { propertiesSection } = homePageData;
  const featuredProperties = propertiesData.filter(
    (property) => property.featured,
  );

  return (
    <section className='bg-sand py-8 md:py-12'>
      <div className='site-container flex flex-col gap-4'>
        <SectionHeading {...propertiesSection} />
        <PropertiesSlider properties={featuredProperties} />
      </div>
    </section>
  );
}
