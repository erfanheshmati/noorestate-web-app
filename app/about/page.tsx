import type { Metadata } from 'next';
import Image from 'next/image';
import ConsultationBanner from '@/components/shared/consultation-banner';
import StatisticsBar from '@/components/shared/statistics-bar';
import { homePageData } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'دربارهٔ نور',
  description:
    'معرفی املاک نور، خدمات مشاوره، انتخاب و بازدید و همراهی تا انجام معامله',
};

export default function AboutPage() {
  const { about } = homePageData;

  return (
    <main className='flex-1 bg-sand'>
      <section className='bg-navy py-8 md:py-12'>
        <div className='site-container grid items-center gap-8 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,560px)_minmax(0,1fr)]'>
          <div className='space-y-3'>
            <h1 className='text-[35px] md:text-[52px] font-black text-background'>
              {about.hero.title}
            </h1>
            <p className='text-[17px] md:text-[30px] font-bold text-gold'>
              {about.hero.tagline}
            </p>
            <p className='text-[14px] md:text-[16px] font-medium text-background leading-7 text-justify'>
              {about.hero.description}
            </p>
          </div>

          <div className='relative h-70 sm:h-110 md:h-130 lg:h-100 xl:h-120 overflow-hidden rounded-[18px]'>
            <Image
              alt={about.hero.imageAlt}
              className='object-cover'
              fill
              priority
              sizes='(max-width: 768px) calc(100vw - 32px), 560px'
              src={about.hero.image}
            />
          </div>
        </div>
      </section>

      <StatisticsBar />

      <section className='py-8 md:py-12'>
        <div className='site-container space-y-4'>
          <div className='space-y-2'>
            <p className='text-[12px] font-bold leading-[1.55] text-slate-500'>
              {about.process.kicker}
            </p>
            <h2 className='text-[28px] font-extrabold leading-[1.55] text-navy md:text-[33px]'>
              {about.process.title}
            </h2>
          </div>

          <div className='grid md:grid-cols-3 gap-3'>
            {about.steps.map((step) => (
              <article
                className='space-y-2 min-h-39 rounded-[14px] border border-slate-200 bg-background p-4'
                key={step.number}
              >
                <p className='text-[13px] font-bold text-amber-800'>
                  {step.number}
                </p>
                <h3 className='text-[19px] font-extrabold text-navy'>
                  {step.title}
                </h3>
                <p className='text-[14px] font-medium text-slate-500'>
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='site-container pb-8 md:pb-12'>
        <ConsultationBanner contact={about.consultation} />
      </section>
    </main>
  );
}
