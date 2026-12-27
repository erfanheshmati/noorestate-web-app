'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Breadcrumb from '@/components/shared/breadcrumb';
import PropertiesFilters from '@/components/properties/properties-filters';
import PropertiesHeading from '@/components/properties/properties-heading';
import PropertiesResults from '@/components/properties/properties-results';
import {
  initialPropertiesFilters,
  propertiesPerBatch,
} from '@/lib/constants';
import {
  getFiltersFromSearchParams,
  getMatchingProperties,
  getSortOrderFromSearchParams,
  parseLocalizedNumber,
  updateSortSearchParam,
  updateFilterSearchParams,
} from '@/lib/utils';
import type {
  PropertyFilters,
  PropertySortOrder,
  ResettablePropertyFilter,
  UpdatePropertyFilter,
  UpdateRangeFilter,
} from '@/types';

function PropertiesPage() {
  const searchParams = useSearchParams();
  const initialSearchParams = searchParams.toString();
  const [filters, setFilters] = useState(() =>
    getFiltersFromSearchParams(new URLSearchParams(initialSearchParams)),
  );
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [sortOrder, setSortOrder] = useState<PropertySortOrder>(() =>
    getSortOrderFromSearchParams(new URLSearchParams(initialSearchParams)),
  );
  const [visiblePropertiesCount, setVisiblePropertiesCount] =
    useState(propertiesPerBatch);
  const [isCardsLoading, setIsCardsLoading] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isMobileFiltersRendered, setIsMobileFiltersRendered] = useState(false);
  const rangeFilterDebounce = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const clearRangeFilterDebounce = () => {
    if (rangeFilterDebounce.current !== null) {
      clearTimeout(rangeFilterDebounce.current);
      rangeFilterDebounce.current = null;
    }
  };

  useEffect(() => {
    const syncFiltersFromUrl = () => {
      clearRangeFilterDebounce();
      const nextFilters = getFiltersFromSearchParams(
        new URLSearchParams(window.location.search),
      );
      const nextSortOrder = getSortOrderFromSearchParams(
        new URLSearchParams(window.location.search),
      );
      setFilters(nextFilters);
      setAppliedFilters(nextFilters);
      setSortOrder(nextSortOrder);
      updateSortSearchParam(nextSortOrder);
      setVisiblePropertiesCount(propertiesPerBatch);
      setIsCardsLoading(false);
    };

    syncFiltersFromUrl();
    window.addEventListener('popstate', syncFiltersFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFiltersFromUrl);
      clearRangeFilterDebounce();
    };
  }, []);

  useEffect(() => {
    if (!isMobileFiltersRendered) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileFiltersOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isMobileFiltersRendered]);

  useEffect(() => {
    if (isMobileFiltersOpen || !isMobileFiltersRendered) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const timeout = window.setTimeout(
      () => setIsMobileFiltersRendered(false),
      prefersReducedMotion ? 0 : 240,
    );

    return () => window.clearTimeout(timeout);
  }, [isMobileFiltersOpen, isMobileFiltersRendered]);

  const matchingProperties = useMemo(() => {
    const properties = getMatchingProperties(appliedFilters);

    if (sortOrder === 'price-ascending') {
      return [...properties].sort(
        (a, b) =>
          (parseLocalizedNumber(a.price) ?? 0) -
          (parseLocalizedNumber(b.price) ?? 0),
      );
    }

    if (sortOrder === 'price-descending') {
      return [...properties].sort(
        (a, b) =>
          (parseLocalizedNumber(b.price) ?? 0) -
          (parseLocalizedNumber(a.price) ?? 0),
      );
    }

    return properties;
  }, [appliedFilters, sortOrder]);

  const updateFilters = (nextFilters: PropertyFilters) => {
    clearRangeFilterDebounce();
    setFilters(nextFilters);
    setAppliedFilters(nextFilters);
    setVisiblePropertiesCount(propertiesPerBatch);
    setIsCardsLoading(false);
    updateFilterSearchParams(nextFilters);
  };

  const updateFilter: UpdatePropertyFilter = (key, value) => {
    updateFilters({ ...filters, [key]: value });
  };

  const updateRangeFilter: UpdateRangeFilter = (
    minimumKey,
    maximumKey,
    rangeMaximum,
    target,
    value,
  ) => {
    const nextFilters = getNextRangeFilters(
      minimumKey,
      maximumKey,
      rangeMaximum,
      target,
      value,
    );
    updateFilters(nextFilters);
  };

  const getNextRangeFilters = (
    minimumKey: 'minimumPrice' | 'minimumArea',
    maximumKey: 'maximumPrice' | 'maximumArea',
    rangeMaximum: number,
    target: 'minimum' | 'maximum',
    value: string,
    clampToOtherBound = false,
  ) => {
    const parsedValue = parseLocalizedNumber(value);
    let normalizedValue =
      parsedValue === undefined
        ? ''
        : String(Math.min(Math.max(parsedValue, 0), rangeMaximum));

    if (clampToOtherBound && parsedValue !== undefined) {
      const currentMinimum = Math.min(
        parseLocalizedNumber(filters[minimumKey]) ?? 0,
        rangeMaximum,
      );
      const currentMaximum = Math.max(
        Math.min(
          parseLocalizedNumber(filters[maximumKey]) ?? rangeMaximum,
          rangeMaximum,
        ),
        currentMinimum,
      );
      normalizedValue =
        target === 'minimum'
          ? String(Math.min(parsedValue, currentMaximum))
          : String(Math.max(parsedValue, currentMinimum));
    }

    return {
      ...filters,
      [target === 'minimum' ? minimumKey : maximumKey]: normalizedValue,
    };
  };

  const updateRangeSlider: UpdateRangeFilter = (
    minimumKey,
    maximumKey,
    rangeMaximum,
    target,
    value,
  ) => {
    const nextFilters = getNextRangeFilters(
      minimumKey,
      maximumKey,
      rangeMaximum,
      target,
      value,
      true,
    );

    setFilters(nextFilters);
    setIsCardsLoading(true);
    clearRangeFilterDebounce();
    rangeFilterDebounce.current = setTimeout(() => {
      setAppliedFilters(nextFilters);
      setVisiblePropertiesCount(propertiesPerBatch);
      setIsCardsLoading(false);
      updateFilterSearchParams(nextFilters);
      rangeFilterDebounce.current = null;
    }, 250);
  };

  const clearFilters = () => {
    updateFilters(initialPropertiesFilters);
    setIsMobileFiltersOpen(false);
  };

  const toggleAmenity = (amenity: string) => {
    const nextAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((item) => item !== amenity)
      : [...filters.amenities, amenity];

    updateFilter('amenities', nextAmenities);
  };

  const openMobileFilters = () => {
    setIsMobileFiltersRendered(true);
    setIsMobileFiltersOpen(true);
  };

  const resetSingleFilter = (key: ResettablePropertyFilter) => {
    updateFilters({ ...appliedFilters, [key]: 'all' });
  };

  const isDefaultSearch =
    appliedFilters.dealType === 'all' &&
    appliedFilters.kind === 'all' &&
    appliedFilters.neighborhood === 'all' &&
    !appliedFilters.minimumPrice &&
    !appliedFilters.maximumPrice &&
    !appliedFilters.minimumArea &&
    !appliedFilters.maximumArea &&
    appliedFilters.bedrooms === 'all' &&
    appliedFilters.amenities.length === 0;
  const resultCount = isDefaultSearch
    ? '۱۸'
    : String(matchingProperties.length);

  return (
    <main className='flex-1 bg-sand'>
      <div className='site-container space-y-6 md:space-y-8 py-8 md:py-12'>
        <div className='space-y-2'>
          <Breadcrumb
            items={[{ label: 'خانه', href: '/' }, { label: 'جستجوی ملک' }]}
          />
          <PropertiesHeading title='ملک‌های موجود در سنقر' />
        </div>

        <div className='grid items-start gap-5 md:grid-cols-[320px_minmax(0,1fr)]'>
          <aside
            aria-labelledby='desktop-filter-title'
            className='hidden md:sticky md:top-24 md:block md:max-h-[calc(100dvh-6rem)] overflow-y-auto self-start rounded-xl border border-slate-200 bg-background p-4'
          >
            <PropertiesFilters
              filters={filters}
              idPrefix='desktop-'
              resultCount={getMatchingProperties(filters).length}
              onClear={clearFilters}
              onToggleAmenity={toggleAmenity}
              onUpdate={updateFilter}
              onUpdateRange={updateRangeFilter}
              onUpdateRangeSlider={updateRangeSlider}
            />
          </aside>

          <PropertiesResults
            filters={appliedFilters}
            isLoading={isCardsLoading}
            onLoadMore={() =>
              setVisiblePropertiesCount((count) =>
                Math.min(count + propertiesPerBatch, matchingProperties.length),
              )
            }
            onOpenFilters={openMobileFilters}
            onResetFilter={resetSingleFilter}
            onSortChange={(order) => {
              setSortOrder(order);
              updateSortSearchParam(order);
              setVisiblePropertiesCount(propertiesPerBatch);
            }}
            properties={matchingProperties}
            resultCount={resultCount}
            sortOrder={sortOrder}
            visiblePropertiesCount={visiblePropertiesCount}
          />
        </div>

        {isMobileFiltersRendered ? (
          <div className='fixed inset-0 z-60 md:hidden'>
            <button
              aria-label='بستن فیلترها'
              className='absolute inset-0 size-full bg-slate-900/50'
              onClick={() => setIsMobileFiltersOpen(false)}
              type='button'
            />
            <aside
              aria-labelledby='mobile-filter-title'
              aria-modal='true'
              className={`absolute inset-x-0 bottom-0 max-h-[80dvh] overflow-y-auto rounded-t-2xl bg-background px-4 pb-6 pt-3 shadow-2xl ${
                isMobileFiltersOpen
                  ? 'motion-safe:animate-[filter-drawer-in_240ms_ease-out]'
                  : 'motion-safe:animate-[filter-drawer-out_240ms_ease-in_forwards]'
              }`}
              role='dialog'
              tabIndex={-1}
            >
              <div
                aria-hidden='true'
                className='mx-auto mb-4 h-1 w-10 rounded-full bg-slate-300'
              />
              <PropertiesFilters
                filters={filters}
                idPrefix='mobile-'
                resultCount={getMatchingProperties(filters).length}
                onClear={clearFilters}
                onClose={() => setIsMobileFiltersOpen(false)}
                onToggleAmenity={toggleAmenity}
                onUpdate={updateFilter}
                onUpdateRange={updateRangeFilter}
                onUpdateRangeSlider={updateRangeSlider}
              />
            </aside>
          </div>
        ) : null}
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<main className='flex-1 bg-sand' />}>
      <PropertiesPage />
    </Suspense>
  );
}
