'use client';

import { FilterIcon } from '@/components/icons/filter-icon';
import { propertySortOptions } from '@/lib/constants';
import { parseLocalizedNumber } from '@/lib/utils';
import type {
  PropertyFilters,
  PropertySortOrder,
  ResettablePropertyFilter,
  SearchProperty,
} from '@/types';
import PropertiesCards from './properties-cards';
import { IoChevronDown, IoSwapVerticalOutline } from 'react-icons/io5';

export default function PropertiesResults({
  resultCount,
  sortOrder,
  properties,
  visiblePropertiesCount,
  isLoading,
  onSortChange,
  onOpenFilters,
  onLoadMore,
}: {
  resultCount: string;
  sortOrder: string;
  filters: PropertyFilters;
  properties: readonly SearchProperty[];
  visiblePropertiesCount: number;
  isLoading: boolean;
  onSortChange: (sortOrder: PropertySortOrder) => void;
  onResetFilter: (key: ResettablePropertyFilter) => void;
  onOpenFilters: () => void;
  onLoadMore: () => void;
}) {
  const localizedResultCount =
    parseLocalizedNumber(resultCount)?.toLocaleString('fa-IR') ?? resultCount;

  return (
    <section aria-labelledby='results-title' className='space-y-4'>
      <button
        className='md:hidden btn-accent px-3 w-full flex items-center justify-between'
        onClick={onOpenFilters}
        type='button'
      >
        <span className='flex items-center gap-2'>
          <FilterIcon className='size-3.5' />
          فیلترها
        </span>
        <IoChevronDown className='size-3 text-slate-500' />
      </button>

      <div className='flex items-center justify-between gap-4'>
        <div
          aria-label='مرتب سازی نتایج'
          role='group'
          className='flex items-center gap-3 text-[13px] overflow-x-auto scrollbar-none'
        >
          <span className='inline-flex shrink-0 items-center gap-1 font-bold text-navy'>
            <IoSwapVerticalOutline aria-hidden='true' className='size-4' />
            مرتب سازی:
          </span>
          {propertySortOptions.map((option) => {
            const isSelected = option.value === sortOrder;
            return (
              <button
                aria-pressed={isSelected}
                className={`hover:text-navy active:text-navy transition-smooth cursor-pointer ${
                  isSelected
                    ? 'font-bold text-navy'
                    : 'font-medium text-slate-500'
                }`}
                key={option.value}
                onClick={() => onSortChange(option.value)}
                type='button'
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <span className='shrink-0 text-[12px] font-bold text-navy'>
          {localizedResultCount} مورد
        </span>
      </div>

      <PropertiesCards
        isLoading={isLoading}
        onLoadMore={onLoadMore}
        properties={properties}
        visiblePropertiesCount={visiblePropertiesCount}
      />
    </section>
  );
}
