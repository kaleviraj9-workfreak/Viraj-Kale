import { useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onBookNow: () => void;
}

export function Header({ onBookNow }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <a href="#top" className="flex items-center gap-gutter-sm group shrink-0">
          <BrandLogo className="h-11 md:h-12 w-auto transition-transform duration-state-change group-hover:scale-[1.02]" />
          <div className="hidden sm:flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none whitespace-nowrap">
              {HOTEL_INFO.name}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap mt-0.5">
              {HOTEL_INFO.subtitle}
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#rooms"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('rooms');
            }}
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Rooms &amp; Rates
          </a>
          <a
            href="#hospitality"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hospitality');
            }}
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Hospitality
          </a>
          <a
            href="#location"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('location');
            }}
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Location
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookNow();
            }}
            className="inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-3 md:px-gutter-lg py-2.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shrink-0 whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Book Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm flex flex-col gap-1"
        >
          <a
            href="#rooms"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('rooms');
            }}
            className="px-3 py-2.5 rounded-[8px] font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-lowest hover:text-light-primary transition-colors"
          >
            Rooms &amp; Rates
          </a>
          <a
            href="#hospitality"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hospitality');
            }}
            className="px-3 py-2.5 rounded-[8px] font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-lowest hover:text-light-primary transition-colors"
          >
            Hospitality
          </a>
          <a
            href="#location"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('location');
            }}
            className="px-3 py-2.5 rounded-[8px] font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-lowest hover:text-light-primary transition-colors"
          >
            Location
          </a>
        </nav>
      )}
    </header>
  );
}
