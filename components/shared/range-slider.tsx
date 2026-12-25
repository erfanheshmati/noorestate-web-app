'use client';

import { useState } from 'react';
import { parseLocalizedNumber } from '@/lib/properties-search';

export default function RangeSlider({
  idPrefix,
  label,
  minimum,
  maximum,
  step,
  minimumValue,
  maximumValue,
  unit,
  onMinimumChange,
  onMaximumChange,
}: {
  idPrefix: string;
  label: string;
  minimum: number;
  maximum: number;
  step: number;
  minimumValue: string;
  maximumValue: string;
  unit: string;
  onMinimumChange: (value: string) => void;
  onMaximumChange: (value: string) => void;
}) {
  const [activeThumb, setActiveThumb] = useState<'minimum' | 'maximum'>(
    'maximum',
  );
  const currentMinimum = Math.min(
    Math.max(parseLocalizedNumber(minimumValue) ?? minimum, minimum),
    maximum,
  );
  const currentMaximum = Math.min(
    maximum,
    Math.max(parseLocalizedNumber(maximumValue) ?? maximum, currentMinimum),
  );
  const minimumLabel =
    (parseLocalizedNumber(minimumValue) === undefined
      ? undefined
      : currentMinimum.toLocaleString('fa-IR')) ?? 'بدون محدودیت';
  const maximumLabel =
    (parseLocalizedNumber(maximumValue) === undefined
      ? undefined
      : currentMaximum.toLocaleString('fa-IR')) ?? 'بدون محدودیت';
  const minimumPercent =
    ((currentMinimum - minimum) / (maximum - minimum)) * 100;
  const maximumPercent =
    ((currentMaximum - minimum) / (maximum - minimum)) * 100;

  return (
    <fieldset className='space-y-2'>
      <legend className='hidden text-[13px] font-bold text-navy'>{label}</legend>
      <div
        className='flex items-center justify-between gap-2 text-[11px] text-slate-500'
        dir='ltr'
      >
        <span dir='rtl'>
          حداکثر: {maximumLabel} {unit}
        </span>
        <span dir='rtl'>
          حداقل: {minimumLabel} {unit}
        </span>
      </div>
      <div className='relative h-6' dir='rtl'>
        <div
          aria-hidden='true'
          className='absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-slate-200'
        >
          <div
            className='absolute inset-y-0 rounded-full bg-navy'
            style={{
              left: `${100 - maximumPercent}%`,
              right: `${minimumPercent}%`,
            }}
          />
        </div>
        <input
          aria-label={`حداقل ${label}`}
          className='range-slider-input'
          dir='rtl'
          id={`${idPrefix}-range`}
          max={maximum}
          min={minimum}
          onChange={(event) =>
            onMinimumChange(
              Number(event.target.value) === minimum
                ? ''
                : event.target.value,
            )
          }
          onFocus={() => setActiveThumb('minimum')}
          onPointerDown={() => setActiveThumb('minimum')}
          step={step}
          style={{ zIndex: activeThumb === 'minimum' ? 3 : 2 }}
          type='range'
          value={currentMinimum}
        />
        <input
          aria-label={`حداکثر ${label}`}
          className='range-slider-input'
          dir='rtl'
          max={maximum}
          min={minimum}
          onChange={(event) =>
            onMaximumChange(
              Number(event.target.value) === maximum ? '' : event.target.value,
            )
          }
          onFocus={() => setActiveThumb('maximum')}
          onPointerDown={() => setActiveThumb('maximum')}
          step={step}
          style={{ zIndex: activeThumb === 'maximum' ? 3 : 2 }}
          type='range'
          value={currentMaximum}
        />
      </div>
    </fieldset>
  );
}
