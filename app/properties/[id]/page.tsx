import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/shared/breadcrumb';
import PropertiesSlider from '@/components/shared/properties-slider';
import PropertiesHeading from '@/components/properties/properties-heading';
import { BathIcon } from '@/components/icons/bath-icon';
import { BedIcon } from '@/components/icons/bed-icon';
import { CheckIcon } from '@/components/icons/check-icon';
import { PhoneIcon } from '@/components/icons/phone-icon';
import { PropertyAreaIcon } from '@/components/icons/property-area-icon';
import { PropertyPinIcon } from '@/components/icons/property-pin-icon';
import { YearIcon } from '@/components/icons/year-icon';
import PropertyGallery from '@/components/properties/property-gallery';
import SharePropertyButton from '@/components/properties/share-property-button';
import {
  homePageData,
  neighborhoods,
  propertyAmenities,
  sonqorNeighborhoodMapCenters,
} from '@/lib/constants';
import { propertiesData } from '@/lib/data';
import { parseLocalizedNumber } from '@/lib/utils';
import Link from 'next/link';

export const instant = false;

export default async function PropertyDetailsPage({
  params,
}: PageProps<'/properties/[id]'>) {
  const { id } = await params;
  const property = propertiesData.find((item) => item.id === id);

  if (!property) {
    notFound();
  }

  const isSonqorNeighborhood =
    property.city === 'سنقر' &&
    (neighborhoods.some(({ value }) => value === property.neighborhood) ||
      homePageData.neighborhoods.some(
        ({ title }) => title === property.neighborhood,
      ));
  const neighborhoodMapCenter =
    sonqorNeighborhoodMapCenters[property.neighborhood];
  let mapSrc: string | undefined;
  if (neighborhoodMapCenter) {
    mapSrc = `https://maps.google.com/maps?${new URLSearchParams({
      q: `${neighborhoodMapCenter.latitude},${neighborhoodMapCenter.longitude}`,
      output: 'embed',
    })}`;
  } else if (isSonqorNeighborhood) {
    mapSrc = `https://maps.google.com/maps?${new URLSearchParams({
      q: `${property.neighborhood}, ${property.city}, ایران`,
      output: 'embed',
    })}`;
  }
  const gallery = property.gallery?.length
    ? property.gallery
    : [{ src: property.image, alt: property.title }];
  const includedAmenities = property.amenities ?? [];
  const price = parseLocalizedNumber(property.price);
  const area = parseLocalizedNumber(property.area);
  const pricePerArea =
    price !== undefined && area
      ? Math.round(price / area).toLocaleString('fa-IR')
      : '—';
  const recommendationCandidates = propertiesData.filter(
    (item) => item.id !== property.id,
  );
  const recommendations = [
    recommendationCandidates.find((item) => item.kind === 'ویلا'),
    recommendationCandidates.find((item) => item.kind === 'آپارتمان'),
  ].filter((item) => item !== undefined);
  const contactHref = homePageData.header.contactHref;

  return (
    <main className='flex-1 bg-sand'>
      <div className='site-container space-y-4 py-8 md:space-y-6 md:py-12'>
        <div className='flex items-center justify-between gap-4'>
          <div className='space-y-1'>
            <Breadcrumb
              items={[
                { label: 'خانه', href: '/' },
                { label: 'جستجوی ملک', href: '/properties' },
                { label: 'جزئیات ملک' },
              ]}
            />
            <PropertiesHeading title={property.title} />
            <p className='flex items-center gap-1 text-[12px] font-medium text-slate-500'>
              <PropertyPinIcon />
              کد ملک{' '}
              {property.id === '634654-zafaranieh-apartment'
                ? '۱۰۴۲'
                : property.id}
              {' · '}
              {property.city}، {property.neighborhood}
            </p>
          </div>
          <div className='flex shrink-0 items-center gap-2 self-center'>
            <SharePropertyButton title={property.title} />
          </div>
        </div>

        <div className='grid gap-4 lg:grid-cols-[minmax(0,1fr)_480px] mb-10'>
          <div className='order-2 space-y-4 lg:order-1'>
            <section className='space-y-2 rounded-xl border border-navy/10 bg-background p-4'>
              <h2 className='text-lg font-extrabold text-navy'>مشخصات ملک</h2>
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-4'>
                {[
                  {
                    Icon: PropertyAreaIcon,
                    value: `${property.area}`,
                    label: 'مساحت بنا',
                  },
                  {
                    Icon: BedIcon,
                    value: property.bedrooms ?? '—',
                    label: 'اتاق خواب',
                  },
                  {
                    Icon: BathIcon,
                    value: property.bathrooms ?? '—',
                    label: 'حمام',
                  },
                  {
                    Icon: YearIcon,
                    value: property.yearBuilt ?? '—',
                    label: 'سال ساخت',
                  },
                ].map((item) => (
                  <div
                    className='flex min-h-21.5 flex-col items-center justify-center gap-1 rounded-lg bg-sand px-2 py-2'
                    key={item.label}
                  >
                    <item.Icon />
                    <span className='text-[14px] md:text-lg font-extrabold text-navy text-center'>
                      {item.value}
                    </span>
                    <span className='text-[12px] text-slate-500'>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className='space-y-2 rounded-xl border border-navy/10 bg-background p-4'>
              <h2 className='text-lg font-extrabold text-navy'>
                درباره این ملک
              </h2>
              <p className='text-[13px] leading-6 text-slate-700'>
                {property.description}
              </p>
              <div className='border-t border-slate-200 pt-3 text-xs font-bold text-slate-500'>
                {`طبقه ${property.floor ?? ''} · واحد ${property.unit ?? ''} · سند ${property.deedType}`}
              </div>
            </section>

            <section className='space-y-2 rounded-xl border border-navy/10 bg-background p-4'>
              <h2 className='text-lg font-extrabold text-navy'>امکانات ملک</h2>
              <ul className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-2'>
                {propertyAmenities.map((amenity) => {
                  const included = includedAmenities.includes(amenity);
                  return (
                    <li
                      className='flex min-h-8 items-center gap-2 rounded-md bg-sand px-2'
                      key={amenity}
                    >
                      <span
                        aria-checked={included}
                        aria-label={`${amenity}: ${included ? 'دارد' : 'ندارد'}`}
                        aria-readonly='true'
                        role='checkbox'
                        className='inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-slate-400 bg-background'
                      >
                        {included ? <CheckIcon className='size-4' /> : null}
                      </span>
                      <span className='text-xs font-medium text-navy leading-0'>
                        {amenity}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className='space-y-2 rounded-xl border border-navy/10 bg-background p-4'>
              <h2 className='text-lg font-extrabold text-navy'>موقعیت ملک</h2>
              <p className='text-[13px] font-medium text-slate-500'>
                {property.city}، {property.neighborhood}
              </p>
              <div className='relative h-40 overflow-hidden rounded-lg bg-sand md:h-46.5'>
                {mapSrc ? (
                  <iframe
                    className='absolute inset-0 size-full border-0'
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'
                    src={mapSrc}
                    title={`موقعیت تقریبی ملک در ${property.neighborhood}، ${property.city}`}
                  />
                ) : (
                  <p className='grid h-full place-items-center text-sm text-slate-500'>
                    نقشه برای این محله در دسترس نیست.
                  </p>
                )}
              </div>
              <p className='text-[11px] text-slate-500'>
                موقعیت نمایش‌داده‌شده تقریبی است و نشانی دقیق ملک را نشان
                نمی‌دهد.
              </p>
            </section>
          </div>

          <div className='order-1 space-y-4 lg:order-2 lg:sticky lg:top-25 lg:self-start'>
            <PropertyGallery gallery={gallery} />
            <aside className='space-y-2 rounded-xl border border-navy/10 bg-background p-4'>
              <span className='inline-flex rounded-lg bg-sand px-2.5 py-1 text-xs font-bold text-navy'>
                {property.type} · قابل مذاکره
              </span>
              <p className='text-2xl font-extrabold text-navy'>
                {property.price} تومان
              </p>
              <p className='text-[13px] font-medium text-slate-500'>
                هر متر مربع {pricePerArea} تومان
              </p>
              <div className='h-px bg-slate-200' />
              <p className='text-[15px] font-bold text-navy'>
                دفتر املاک نور، سنقر
              </p>
              <p className='text-[13px] font-medium text-slate-500'>
                برای مشاوره و رزرو زمان بازدید، با دفتر تماس بگیرید.
              </p>
              <Link
                className='flex items-center justify-end gap-2 text-[14px] font-bold text-navy'
                dir='ltr'
                href={contactHref}
              >
                {homePageData.footer.phone}
                <PhoneIcon />
              </Link>
              <Link className='btn-secondary w-full' href={contactHref}>
                درخواست بازدید
              </Link>
            </aside>
          </div>
        </div>

        {recommendations.length ? (
          <section className='space-y-1'>
            <h2 className='text-xl md:text-2xl font-extrabold text-navy'>
              ملک‌های پیشنهادی
            </h2>
            <PropertiesSlider
              id='similar-properties-slider'
              label='ملک‌های پیشنهادی'
              properties={recommendations}
            />
          </section>
        ) : null}
      </div>
    </main>
  );
}
