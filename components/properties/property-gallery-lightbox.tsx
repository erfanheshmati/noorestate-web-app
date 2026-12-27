'use client';

import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { useEffect, useState } from 'react';
import { IoChevronBack, IoChevronForward, IoClose } from 'react-icons/io5';

export type PropertyGalleryPhoto = {
  src: string;
  alt: string;
};

export default function PropertyGalleryLightbox({
  gallery,
  activePhoto,
  onClose,
  onSelectPhoto,
}: {
  gallery: readonly PropertyGalleryPhoto[];
  activePhoto: number;
  onClose: () => void;
  onSelectPhoto: (index: number) => void;
}) {
  const [thumbnailCurrentSlide, setThumbnailCurrentSlide] = useState(0);
  const [thumbnailMaxSlide, setThumbnailMaxSlide] = useState(0);
  const [thumbnailSliderRef, thumbnailSlider] = useKeenSlider<HTMLDivElement>({
    rtl: true,
    slides: { perView: 2, spacing: 8 },
    breakpoints: {
      '(min-width: 480px)': {
        slides: { perView: 3, spacing: 8 },
      },
      '(min-width: 768px)': {
        slides: { perView: 4, spacing: 8 },
      },
      '(min-width: 1024px)': {
        slides: { perView: 6, spacing: 8 },
      },
      '(min-width: 1280px)': {
        slides: { perView: 8, spacing: 8 },
      },
      '(min-width: 1440px)': {
        slides: { perView: 10, spacing: 8 },
      },
    },
    created(instance) {
      setThumbnailCurrentSlide(instance.track.details.rel);
      setThumbnailMaxSlide(instance.track.details.maxIdx);
    },
    slideChanged(instance) {
      setThumbnailCurrentSlide(instance.track.details.rel);
    },
    updated(instance) {
      setThumbnailMaxSlide(instance.track.details.maxIdx);
    },
  });

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, []);

  useEffect(() => {
    thumbnailSlider.current?.moveToIdx(activePhoto);
  }, [activePhoto, thumbnailSlider]);

  return createPortal(
    <div
      aria-label='نمایش عکس‌های ملک'
      aria-modal='true'
      className='fixed inset-0 z-100 grid h-dvh w-screen place-items-center bg-slate-950 p-4'
      role='dialog'
    >
      <button
        aria-label='بستن گالری'
        className='absolute right-4 top-4 btn-accent p-2'
        onClick={onClose}
        type='button'
      >
        <IoClose className='size-6' />
      </button>
      <div className='relative h-[70dvh] w-full'>
        <Image
          alt={gallery[activePhoto].alt}
          className='object-contain'
          fill
          sizes='(max-width: 1056px) calc(100vw - 2rem), 1024px'
          src={gallery[activePhoto].src}
        />
      </div>
      <div className='absolute bottom-5 inset-x-4 flex items-center gap-2'>
        {thumbnailMaxSlide > 0 ? (
          <button
            aria-label='عکس قبلی'
            className='btn-accent size-9 shrink-0 p-1'
            disabled={thumbnailCurrentSlide === 0}
            onClick={() => thumbnailSlider.current?.prev()}
            type='button'
          >
            <IoChevronForward className='size-5' />
          </button>
        ) : null}
        <div
          aria-label='انتخاب تصویر'
          aria-roledescription='carousel'
          className='keen-slider min-w-0 flex-1'
          ref={thumbnailSliderRef}
          role='region'
        >
          {gallery.map((photo, index) => (
            <button
              aria-label={`نمایش عکس ${index + 1}`}
              aria-pressed={activePhoto === index}
              className={`keen-slider__slide relative h-20 overflow-hidden rounded-md border-2 transition-smooth cursor-pointer ${activePhoto === index ? 'border-gold' : 'border-transparent hover:border-gold'}`}
              key={photo.src}
              onClick={() => onSelectPhoto(index)}
              type='button'
            >
              <Image
                alt=''
                className='object-cover'
                fill
                sizes='(max-width: 479px) 25vw, (max-width: 767px) 20vw, (max-width: 1023px) 18vw, 15vw'
                src={photo.src}
              />
            </button>
          ))}
        </div>
        {thumbnailMaxSlide > 0 ? (
          <button
            aria-label='عکس بعدی'
            className='btn-accent size-9 shrink-0 p-1'
            disabled={thumbnailCurrentSlide === thumbnailMaxSlide}
            onClick={() => thumbnailSlider.current?.next()}
            type='button'
          >
            <IoChevronBack className='size-5' />
          </button>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
