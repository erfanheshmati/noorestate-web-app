'use client';

import { useEffect, useRef, useState } from 'react';
import { IoChevronDown } from 'react-icons/io5';

export default function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  className = '',
}: {
  id: string;
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLLabelElement>(null);
  const selectedOption =
    options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <label
      className={`relative block ${className}`}
      htmlFor={id}
      ref={containerRef}
    >
      <span className='sr-only'>{label}</span>
      <button
        aria-expanded={isOpen}
        aria-haspopup='listbox'
        className='select-field flex items-center justify-between'
        id={id}
        onClick={() => setIsOpen((current) => !current)}
        type='button'
      >
        <span className='truncate'>{selectedOption.label}</span>
      </button>
      <span
        aria-hidden='true'
        className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
      >
        <IoChevronDown className='size-3' />
      </span>

      {isOpen ? (
        <div
          aria-label={label}
          className='absolute top-[calc(100%+8px)] inset-x-0 z-50 max-h-64 overflow-y-auto rounded-[10px] border border-slate-200 bg-background p-1 shadow-[0_12px_32px_rgba(25,47,83,0.16)]'
          role='listbox'
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                aria-selected={isSelected}
                className={`flex min-h-10 w-full items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium transition-smooth ${
                  isSelected
                    ? 'bg-gold/10 text-navy'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-navy'
                }`}
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                role='option'
                type='button'
              >
                <span>{option.label}</span>
                {isSelected ? (
                  <span aria-hidden='true' className='text-gold'>
                    ✓
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </label>
  );
}
