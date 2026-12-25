import SectionHeading from './section-heading';
import PropertiesSlider from './properties-slider';
import { homePageData } from '../../lib/data';

export default function PropertiesSection() {
  const { propertiesSection, properties } = homePageData;

  return (
    <section className='bg-sand py-8 md:py-12'>
      <div className='site-container flex flex-col gap-4'>
        <SectionHeading {...propertiesSection} />
        <PropertiesSlider properties={properties} />
      </div>
    </section>
  );
}
