import SearchForm from './search-form';
import { homePageData } from '../../lib/constants';

export default function HeroSection() {
  const { hero } = homePageData;

  return (
    <section className='relative bg-[url(/images/hero.avif)] bg-cover bg-center text-background'>
      {/* Overlay */}
      <div className='absolute inset-0 bg-linear-to-l from-[#041430]/80 via-[#051733]/70 to-[#051733]/20' />

      {/* Content */}
      <div className='site-container relative z-10 min-h-110 sm:min-h-120 md:min-h-140 flex items-center'>
        <div className='w-full flex flex-col gap-3'>
          <p className='flex items-center gap-2 text-[13px] font-medium text-gold'>
            <span className='size-1.5 rounded-full bg-gold' />
            {hero.eyebrow}
          </p>
          <h1 className='text-[35px] sm:text-[45px] md:text-[59px] font-black'>
            {hero.title}
          </h1>
          <p className='text-[15px] leading-7 text-background/85 max-[700px]:text-sm'>
            {hero.description}
          </p>
          <SearchForm />
        </div>
      </div>
    </section>
  );
}
