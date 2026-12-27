import { HouseIcon } from '../icons/house-icon';
import { homePageData } from '../../lib/constants';
import Link from 'next/link';

export default function Footer() {
  const { brand, footer } = homePageData;

  return (
    <footer className='bg-navy py-8 md:py-12'>
      <div className='site-container flex flex-col sm:flex-row items-start md:items-center justify-between gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]'>
        <Link
          className='flex items-center gap-2 max-w-max'
          href={brand.href}
          aria-label={brand.name}
        >
          <HouseIcon />
          <span className='flex flex-col gap-1'>
            <strong className='text-[22px] font-extrabold text-background'>
              {brand.name}
            </strong>
            <span className='text-[10px] text-gold'>{brand.tagline}</span>
          </span>
        </Link>

        <nav className='hidden lg:flex lg:justify-self-center'>
          {footer.links.map(({ label, href }, index) => (
            <div
              key={label}
              className='text-[13px] font-medium text-background/80'
            >
              <Link className='hover:text-gold transition-smooth' href={href}>
                {label}
              </Link>
              <span
                className={
                  index === footer.links.length - 1 ? 'hidden' : 'mx-4'
                }
                aria-hidden='true'
              >
                •
              </span>
            </div>
          ))}
        </nav>

        <div className='text-[14px] font-bold text-background lg:justify-self-end'>
          {footer.address}
          <p className='flex items-center gap-2 text-[12px] font-medium'>
            <span dir='ltr'>{footer.phone}</span>
            <span className='text-slate-500'>|</span>
            <span>{footer.workingDays}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
