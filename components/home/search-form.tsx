'use client';

import { useState, type FormEventHandler } from 'react';
import { useRouter } from 'next/navigation';
import {
  dealTypes,
  initialPropertiesFilters,
  neighborhoods,
  propertyKinds,
} from '@/lib/constants';
import type { UpdatePropertyFilter } from '@/types';
import SelectField from '@/components/shared/select-field';

export default function SearchForm() {
  const router = useRouter();
  const [filters, setFilters] = useState(initialPropertiesFilters);

  const updateFilter: UpdatePropertyFilter = (key, value) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [key]: value,
    }));
  };

  const submitSearch: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();

    const searchParams = new URLSearchParams();
    if (filters.dealType !== initialPropertiesFilters.dealType) {
      searchParams.set('dealType', filters.dealType);
    }
    if (filters.kind !== initialPropertiesFilters.kind) {
      searchParams.set('kind', filters.kind);
    }
    if (filters.neighborhood !== initialPropertiesFilters.neighborhood) {
      searchParams.set('neighborhood', filters.neighborhood);
    }

    const query = searchParams.toString();
    router.push(query ? `/properties?${query}` : '/properties');
  };

  return (
    <div className='w-full max-w-3xl'>
      <form
        className='flex flex-col md:flex-row md:items-center gap-2 rounded-xl bg-background p-2 md:p-3'
        onSubmit={submitSearch}
      >
        <SelectField
          className='w-full'
          id='quick-kind'
          label='نوع ملک'
          onChange={(value) => updateFilter('kind', value)}
          options={propertyKinds}
          value={filters.kind}
        />
        <SelectField
          className='w-full'
          id='quick-deal-type'
          label='نوع معامله'
          onChange={(value) => updateFilter('dealType', value)}
          options={dealTypes}
          value={filters.dealType}
        />
        <SelectField
          className='w-full'
          id='quick-neighborhood'
          label='محله'
          onChange={(value) => updateFilter('neighborhood', value)}
          options={neighborhoods}
          value={filters.neighborhood}
        />
        <button className='btn-secondary shrink-0' type='submit'>
          جستجو
        </button>
      </form>
    </div>
  );
}
