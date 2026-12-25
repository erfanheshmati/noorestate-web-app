import Link from 'next/link';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function Breadcrumb({
  items,
}: {
  items: readonly BreadcrumbItem[];
}) {
  return (
    <nav aria-label='مسیر صفحه' className='text-[12px] font-bold text-slate-500'>
      <ol className='flex flex-wrap items-center gap-1'>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li className='inline-flex items-center gap-1' key={item.label}>
              {index > 0 ? <span aria-hidden='true'>/</span> : null}
              {item.href && !isCurrent ? (
                <Link className='hover:text-navy active:text-navy transition-smooth' href={item.href}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isCurrent ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
