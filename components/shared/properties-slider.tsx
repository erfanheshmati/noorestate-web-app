'use client';

import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { useState } from 'react';
import type { Property } from '@/types';
import PropertyCard from './property-card';

export default function PropertiesSlider({
  properties,
  label = 'املاک منتخب',
  id = 'properties-slider',
}: {
  properties: readonly Property[];
  label?: string;
  id?: string;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [maxSlide, setMaxSlide] = useState(0);
  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    rtl: true,
    slides: { perView: 1.2, spacing: 16 },
    breakpoints: {
      '(min-width: 500px)': {
        slides: { perView: 1.4, spacing: 16 },
      },
      '(min-width: 640px)': {
        slides: { perView: 2.2, spacing: 16 },
      },
      '(min-width: 1024px)': {
        slides: { perView: 2.6, spacing: 16 },
      },
      '(min-width: 1320px)': {
        slides: { perView: 3.2, spacing: 16 },
      },
      '(min-width: 1440px)': {
        slides: { perView: 3.6, spacing: 16 },
      },
    },
    created(instance) {
      setCurrentSlide(instance.track.details.rel);
      setMaxSlide(instance.track.details.maxIdx);
    },
    slideChanged(instance) {
      setCurrentSlide(instance.track.details.rel);
    },
    updated(instance) {
      setMaxSlide(instance.track.details.maxIdx);
    },
  });

  return (
    <div>
      {/* Slider View */}
      <div className='properties-slider-viewport overflow-hidden px-2'>
        <div
          aria-label={label}
          aria-roledescription='carousel'
          className='keen-slider properties-slider'
          id={id}
          ref={sliderRef}
          role='region'
        >
          {properties.map((property) => (
            <div
              className='keen-slider__slide properties-slider-slide'
              key={property.id}
            >
              <PropertyCard property={property} />
            </div>
          ))}
        </div>
      </div>

      {/* Dot Buttons */}
      {maxSlide > 0 ? (
        <div className='mt-5 flex justify-center gap-2'>
          {Array.from({ length: maxSlide + 1 }, (_, index) => (
            <button
              aria-controls={id}
              aria-current={currentSlide === index ? 'true' : undefined}
              aria-label={`رفتن به اسلاید ${index + 1}`}
              className={`size-2 rounded-full transition-smooth cursor-pointer ${
                currentSlide === index
                  ? 'bg-navy w-6'
                  : 'bg-slate-300 hover:bg-slate-400'
              }`}
              key={index}
              onClick={() => slider.current?.moveToIdx(index)}
              type='button'
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
