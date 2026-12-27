import Link from 'next/link';
import ArchitectureDesign from '../home/architexture-design';

export default function ConsultationBanner({
  contact,
}: {
  contact: {
    title: string;
    description: string;
    href: string;
    label: string;
  };
}) {
  return (
    <div className='relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 rounded-2xl bg-navy p-5 md:p-7 text-background overflow-hidden'>
      <div className='space-y-1 z-10'>
        <h3 className='text-[19px] md:text-[24px] font-extrabold'>
          {contact.title}
        </h3>
        <p className='text-[13px] font-medium text-background/80'>
          {contact.description}
        </p>
      </div>

      <ArchitectureDesign className='absolute translate-x-1/8 sm:translate-x-1/30 md:-translate-x-2/8 lg:-translate-x-5/12 xl:-translate-x-4/6 2xl:-translate-x-4/6' />

      <Link className='btn-secondary z-10' href={contact.href}>
        {contact.label}
      </Link>
    </div>
  );
}
