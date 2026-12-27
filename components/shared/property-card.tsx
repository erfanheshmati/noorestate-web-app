'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { HeartIcon } from '../icons/heart-icon';
import { LocationIcon } from '../icons/location-icon';
import { homePageData } from '../../lib/constants';
import type { Property } from '@/types';

export default function PropertyCard({
  property,
  imageLoading,
  imageOverride,
}: {
  property: Property;
  imageLoading?: 'eager' | 'lazy';
  imageOverride?: string;
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  return (
    <article className='relative overflow-hidden rounded-xl border border-slate-200 bg-background transition-smooth hover:-translate-y-1 hover:shadow-xl'>
      <Link
        href={`/properties/${property.id}`}
        className='block cursor-pointer'
        aria-label={`مشاهده ملک ${property.title}`}
      >
        <div className='relative h-60'>
          <Image
            src={imageOverride ?? property.image}
            alt={property.title}
            fill
            unoptimized
            loading={imageLoading}
            fetchPriority={imageLoading === 'eager' ? 'high' : undefined}
            sizes='(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw'
            className='object-cover'
          />
          <span className='absolute right-3 top-3 rounded-md bg-background px-2.5 py-1 text-[11px] font-bold text-navy'>
            {property.type}
          </span>
        </div>
        <div className='space-y-2 p-4'>
          <h3 className='truncate text-[17px] font-extrabold text-navy'>
            {property.title}
          </h3>
          <p className='flex items-center gap-1 text-[12px] font-medium text-slate-500'>
            <LocationIcon className='size-4' />
            {property.city}
            {'، '}
            {property.neighborhood}
          </p>
          <div className='flex items-center gap-2 text-[12px] font-medium text-slate-500'>
            {property.area}
            {' متر'}
            <span className='w-px bg-slate-300 h-3' />
            {property.bedrooms}
            {' خواب'}
          </div>

          <div className='w-full h-px bg-slate-200' />

          <div className='flex items-center justify-between'>
            <span className='text-[15px] font-extrabold text-navy'>
              {property.price} {homePageData.currency}
            </span>
            <span
              className='text-lg leading-none text-slate-500 group-hover:text-navy transition-smooth'
              aria-hidden='true'
            >
              ←
            </span>
          </div>
        </div>
      </Link>
      <button
        type='button'
        onClick={() => {
          setHasInteracted(true);
          setIsLiked((liked) => !liked);
        }}
        className={`hidden absolute left-3 top-3 z-10 size-8 place-items-center rounded-full bg-background transition-smooth cursor-pointer ${
          isLiked ? 'text-rose-600' : 'text-navy hover:text-rose-600'
        }`}
        aria-pressed={isLiked}
        aria-label={
          isLiked ? 'حذف از علاقه‌مندی‌ها' : homePageData.favoriteLabel
        }
        title={isLiked ? 'حذف از علاقه‌مندی‌ها' : homePageData.favoriteLabel}
      >
        <HeartIcon
          filled={isLiked}
          className={
            hasInteracted ? (isLiked ? 'heart-pop' : 'heart-unpop') : ''
          }
        />
      </button>
    </article>
  );
}
