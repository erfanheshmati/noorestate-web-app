import PropertyCard from '@/components/shared/property-card';
import { propertiesPerBatch } from '@/lib/properties-search';
import type { SearchProperty } from '@/types';

function PropertyCardSkeleton() {
  return (
    <article
      aria-hidden='true'
      className='overflow-hidden rounded-xl border border-slate-200 bg-background'
    >
      <div className='h-60 bg-slate-200 motion-safe:animate-pulse' />
      <div className='space-y-3 p-4'>
        <div className='h-5 w-3/4 rounded bg-slate-200 motion-safe:animate-pulse' />
        <div className='h-4 w-1/2 rounded bg-slate-200 motion-safe:animate-pulse' />
        <div className='h-4 w-1/3 rounded bg-slate-200 motion-safe:animate-pulse' />
        <div className='h-px w-full bg-slate-200' />
        <div className='h-5 w-1/2 rounded bg-slate-200 motion-safe:animate-pulse' />
      </div>
    </article>
  );
}

export default function PropertiesCards({
  properties,
  visiblePropertiesCount,
  isLoading,
  onLoadMore,
}: {
  properties: readonly SearchProperty[];
  visiblePropertiesCount: number;
  isLoading: boolean;
  onLoadMore: () => void;
}) {
  const visibleProperties = properties.slice(0, visiblePropertiesCount);

  if (isLoading) {
    return (
      <div
        aria-busy='true'
        className='grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-1 md-wide:grid-cols-2 xl:grid-cols-3'
      >
        <span className='sr-only' role='status'>
          در حال بارگذاری آگهی‌ها
        </span>
        {Array.from(
          { length: Math.min(visiblePropertiesCount, propertiesPerBatch) },
          (_, index) => (
            <PropertyCardSkeleton key={index} />
          ),
        )}
      </div>
    );
  }

  return (
    <>
      {visibleProperties.length > 0 ? (
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-1 md-wide:grid-cols-2 xl:grid-cols-3'>
          {visibleProperties.map((property, index) => (
            <PropertyCard
              imageLoading={index === 0 ? 'eager' : undefined}
              key={property.id}
              property={property}
            />
          ))}
        </div>
      ) : (
        <p className='rounded-xl border border-slate-200 bg-background p-6 text-center text-sm text-slate-500'>
          ملکی با این مشخصات پیدا نشد.
        </p>
      )}

      {visibleProperties.length < properties.length ? (
        <div className='mt-3 flex justify-center'>
          <button className='btn-accent' onClick={onLoadMore} type='button'>
            مشاهده بیشتر
          </button>
        </div>
      ) : null}
    </>
  );
}
