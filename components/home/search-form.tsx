'use client';

import { useState } from 'react';
import { homePageData } from '@/lib/data';

export default function SearchForm() {
  const [activeSearchType, setActiveSearchType] = useState<string>(
    homePageData.searchTypes[0].id,
  );

  return (
    <form className='w-full max-w-4xl rounded-2xl bg-background p-3 md:p-4 text-slate-800 shadow-lg flex flex-col gap-2'>
      <div className='flex items-center gap-2'>
        {homePageData.searchTypes.map(({ id, label }) => (
          <button
            aria-pressed={activeSearchType === id}
            className={activeSearchType === id ? 'btn-primary' : 'btn-accent'}
            key={id}
            onClick={() => setActiveSearchType(id)}
            type='button'
          >
            {label}
          </button>
        ))}
      </div>
      <div className='flex gap-2 max-sm:flex-col'>
        <input
          className='input'
          aria-label='Search by neighborhood'
          placeholder='نام محله را وارد کنید'
        />
        <button className='btn-secondary' type='submit'>
          جستجو
        </button>
      </div>
    </form>
  );
}
