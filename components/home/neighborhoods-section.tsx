import { LocationIcon } from '../icons/location-icon';
import SectionHeading from './section-heading';
import { homePageData } from '../../lib/constants';
import Link from 'next/link';

export default function NeighborhoodsSection() {
  const { neighborhoodsSection, neighborhoods } = homePageData;

  return (
    <section className='bg-background py-8 md:py-12'>
      <div className='site-container space-y-4'>
        <SectionHeading {...neighborhoodsSection} />
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {neighborhoods.map(({ title, listings, href }) => (
            <Link
              className='flex items-center justify-between rounded-xl bg-sand p-4 text-navy transition-smooth hover:bg-[#f3eddf] active:bg-[#f3eddf] group'
              href={href}
              key={title}
            >
              <span className='flex items-center gap-2'>
                <LocationIcon className='size-5' />
                <span className='flex flex-col gap-1'>
                  <strong className='text-[16px] font-bold'>{title}</strong>
                  <span className='text-[12px] font-medium text-slate-500'>
                    {listings}
                  </span>
                </span>
              </span>
              <span
                className='group-hover:text-navy transition-smooth'
                aria-hidden='true'
              >
                ←
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
