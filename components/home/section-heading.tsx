import { SectionHeadingProps } from '@/types';
import Link from 'next/link';

export default function SectionHeading({
  kicker,
  title,
  description,
  action,
  actionHref,
}: SectionHeadingProps) {
  return (
    <div className='flex items-center justify-between gap-4'>
      <div className='flex flex-col gap-1'>
        <p className='text-[12px] font-bold text-slate-500'>{kicker}</p>
        <h2 className='text-[25px] md:text-[33px] font-extrabold text-navy'>
          {title}
        </h2>
        <p className='text-[13px] md:text-[15px] font-medium text-slate-500 line-clamp-1'>
          {description}
        </p>
      </div>
      {action && actionHref ? (
        <Link className='btn-accent' href={actionHref}>
          {action}
        </Link>
      ) : null}
    </div>
  );
}
