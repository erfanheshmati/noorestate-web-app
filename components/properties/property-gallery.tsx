'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PhotoIcon } from '@/components/icons/photo-icon';
import PropertyGalleryLightbox, {
  type PropertyGalleryPhoto,
} from '@/components/properties/property-gallery-lightbox';

export default function PropertyGallery({
  gallery,
}: {
  gallery: readonly PropertyGalleryPhoto[];
}) {
  const [mainPhotoIndex, setMainPhotoIndex] = useState(gallery.length - 1);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const mainPhoto = gallery[mainPhotoIndex];

  return (
    <>
      <section aria-label='تصاویر ملک' className='flex flex-col gap-2'>
        <button
          aria-label='نمایش تصویر بزرگ'
          className='group relative h-60 sm:h-70 md:h-80 overflow-hidden rounded-xl cursor-pointer'
          onClick={() => setActivePhoto(mainPhotoIndex)}
          type='button'
        >
          <Image
            alt={mainPhoto.alt}
            fill
            preload
            sizes='(max-width: 768px) 100vw, 70vw'
            src={mainPhoto.src}
            className='object-cover group-hover:scale-102 transition-smooth'
          />
          <span className='absolute bottom-3 right-3 inline-flex gap-1 btn-primary px-2.5 py-1.5 text-xs'>
            <PhotoIcon />
            مشاهده {gallery.length.toLocaleString('fa-IR')} عکس
          </span>
        </button>
        {gallery.length > 1 ? (
          <div className='grid grid-cols-3 gap-2'>
            {gallery.slice(0, 3).map((photo, index) => (
              <button
                aria-label={`نمایش تصویر ${index + 1}`}
                aria-pressed={mainPhotoIndex === index}
                className={`relative h-22 sm:h-28 md:h-36 lg:h-30 overflow-hidden rounded-xl border-2 transition-smooth cursor-pointer ${
                  mainPhotoIndex === index
                    ? 'border-gold'
                    : 'border-transparent hover:border-gold'
                }`}
                key={photo.src}
                onClick={() => setMainPhotoIndex(index)}
                type='button'
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading={index === 0 ? 'eager' : 'lazy'}
                  sizes='(max-width: 768px) 50vw, 25vw'
                  className='object-cover'
                />
              </button>
            ))}
          </div>
        ) : null}
      </section>

      {activePhoto !== null ? (
        <PropertyGalleryLightbox
          activePhoto={activePhoto}
          gallery={gallery}
          onClose={() => setActivePhoto(null)}
          onSelectPhoto={(index) => {
            setMainPhotoIndex(index);
            setActivePhoto(index);
          }}
        />
      ) : null}
    </>
  );
}
