'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Brand from './brand';
import CloseIcon from '../icons/close-icon';
import MenuIcon from '../icons/menu-icon';
import { homePageData } from '../../lib/constants';

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { header } = homePageData;

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isMobileMenuOpen]);

  return (
    <header className='h-17 md:h-19 bg-background shadow-md sticky top-0 z-50'>
      <div className='site-container flex h-full items-center justify-between'>
        <Brand />
        <nav
          className='flex h-full items-center gap-8 text-[14px] max-md:hidden'
          aria-label={header.navigationLabel}
        >
          {header.navigation.map(({ label, href }) => {
            const active =
              pathname === href ||
              (href !== '/' && pathname.startsWith(`${href}/`));

            return (
              <Link
                aria-current={active ? 'page' : undefined}
                className={`relative grid h-full place-items-center transition-smooth duration-200 hover:text-navy ${
                  active ? 'font-bold text-navy' : 'font-medium text-slate-500'
                }`}
                href={href}
                key={label}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <Link className='btn-secondary max-md:hidden' href={header.contactHref}>
          {header.contactLabel}
        </Link>
        <button
          aria-controls='mobile-navigation'
          aria-expanded={isMobileMenuOpen}
          aria-label={header.mobileMenuOpenLabel}
          className='btn-accent md:hidden p-2'
          onClick={() => setIsMobileMenuOpen(true)}
          type='button'
        >
          <MenuIcon />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isMobileMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Mobile Menu Background */}
        <button
          aria-label={header.mobileMenuCloseLabel}
          className='absolute inset-0 size-full cursor-default bg-slate-950/50'
          onClick={() => setIsMobileMenuOpen(false)}
          tabIndex={isMobileMenuOpen ? 0 : -1}
          type='button'
        />
        {/* Mobile Menu Content */}
        <aside
          aria-label={header.navigationLabel}
          aria-modal={isMobileMenuOpen}
          className={`absolute inset-y-0 right-0 flex h-dvh w-[min(70vw,360px)] flex-col bg-background px-4 pb-4 shadow-2xl transition-smooth ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          id='mobile-navigation'
          inert={!isMobileMenuOpen}
          role='dialog'
        >
          <div className='flex items-center justify-between h-17'>
            <Brand />
            <button
              aria-label={header.mobileMenuCloseLabel}
              className='btn-accent p-2'
              onClick={() => setIsMobileMenuOpen(false)}
              type='button'
            >
              <CloseIcon />
            </button>
          </div>

          <div className='border-b border-slate-200' />

          <nav
            className='flex flex-col gap-2 py-4'
            aria-label={header.navigationLabel}
          >
            {header.navigation.map(({ label, href }) => {
              const active =
                pathname === href ||
                (href !== '/' && pathname.startsWith(`${href}/`));

              return (
                <Link
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-lg px-4 py-2.5 text-sm transition-smooth hover:bg-sand ${
                    active
                      ? 'font-bold text-navy bg-sand'
                      : 'font-medium text-slate-500'
                  }`}
                  href={href}
                  key={label}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <Link
            className='btn-secondary mt-auto'
            href={header.contactHref}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {header.contactLabel}
          </Link>
        </aside>
      </div>
    </header>
  );
}
