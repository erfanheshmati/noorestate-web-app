import Image from 'next/image';
import { notFound } from 'next/navigation';
import { homePageData } from '@/lib/data';

export const instant = false;

export default async function PropertyPage({
  params,
}: PageProps<'/properties/[id]'>) {
  const { id } = await params;
  const property = homePageData.properties.find((item) => item.id === id);

  if (!property) {
    notFound();
  }

  return (
    <main className='container mx-auto px-4 py-10'>
      <article className='mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-background'>
        <div className='relative h-96'>
          <Image
            src={property.image}
            alt={property.title}
            fill
            unoptimized
            sizes='(max-width: 768px) 100vw, 768px'
            className='object-cover'
          />
        </div>
        <div className='space-y-3 p-6'>
          <h1 className='text-2xl font-extrabold text-navy'>
            {property.title}
          </h1>
          <p className='text-sm text-slate-500'>
            {property.city}، {property.neighborhood}
          </p>
          <p className='text-lg font-extrabold text-navy'>
            {property.price} {homePageData.currency}
          </p>
        </div>
      </article>
    </main>
  );
}
