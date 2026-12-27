import { HouseIcon } from '../icons/house-icon';
import { homePageData } from '../../lib/constants';
import Link from 'next/link';

export default function Brand() {
  const { brand } = homePageData;

  return (
    <Link
      className='flex items-center gap-2 text-navy'
      href={brand.href}
      aria-label={brand.name}
    >
      <HouseIcon />
      <span className='flex flex-col'>
        <strong className='text-[22px] font-black'>{brand.name}</strong>
        <span className='text-[10px] font-medium text-slate-500'>
          {brand.tagline}
        </span>
      </span>
    </Link>
  );
}
