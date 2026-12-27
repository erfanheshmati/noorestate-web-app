import { TrustIcon } from '../icons/trust-icon';
import { ConsultIcon } from '../icons/consult-icon';
import SectionHeading from './section-heading';
import { homePageData } from '../../lib/constants';
import { VisitIcon } from '../icons/visit-icon';
import ConsultationBanner from '@/components/shared/consultation-banner';

export default function ServicesSection() {
  const { services, servicesSection, contact } = homePageData;
  const serviceIcons = {
    consult: ConsultIcon,
    trust: TrustIcon,
    visit: VisitIcon,
  };

  return (
    <section className='bg-sand py-8 md:py-12'>
      <div className='site-container space-y-4'>
        <SectionHeading {...servicesSection} />
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-12'>
          {services.map(({ icon, title, text }) => {
            const Icon = serviceIcons[icon];

            return (
              <article
                className='flex min-h-27 items-center gap-4 rounded-xl border border-slate-200 bg-background p-4'
                key={title}
              >
                <span className='grid size-11 shrink-0 place-items-center rounded-lg bg-sand text-navy'>
                  <Icon className='size-5' />
                </span>
                <span className='space-y-1'>
                  <h3 className='text-[16px] font-extrabold text-navy'>
                    {title}
                  </h3>
                  <p className='text-[13px] font-medium text-slate-500'>
                    {text}
                  </p>
                </span>
              </article>
            );
          })}
        </div>
        <ConsultationBanner contact={contact} />
      </div>
    </section>
  );
}
