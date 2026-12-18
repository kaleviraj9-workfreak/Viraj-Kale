import { ArrowDown, BadgePercent, Car, MapPin, Phone, Star, Users } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { BrandLogo } from './BrandLogo';

interface HeroSectionProps {
  onExploreRooms: () => void;
  onViewMap: () => void;
}

export function HeroSection({ onExploreRooms, onViewMap }: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-gutter-xl pb-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              <Users className="w-[15px] h-[15px]" aria-hidden="true" />
              <span>Rooms for 2–6 Guests · Hall for 10+ · Open Year-Round</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Warm hospitality in the heart of the Sahyadri hills
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            A peaceful hillside basecamp designed for groups of two to six—plus a spacious booking hall for larger gatherings. Return from misty ridge trails to spotless VIP Non-AC and AC rooms, home-cooked meals, and honest nightly rates.
          </p>

          {/* Eye-Catching Prices Negotiable Highlight */}
          <div className="rounded-md bg-light-primary text-light-on-primary px-gutter-md py-3 shadow-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <BadgePercent className="w-5 h-5 text-light-inverse-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-label text-label-lg leading-tight">
                  Prices Negotiable on Direct Inquiry
                </span>
                <span className="font-body text-label-sm opacity-90">
                  Special group rates, multi-night stays &amp; hall bookings at the front desk
                </span>
              </div>
            </div>
            <a
              href={HOTEL_INFO.ownerRatesPhones[0].href}
              className="px-3 py-1.5 rounded-[8px] bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              Rates: {HOTEL_INFO.ownerRatesPhones[0].display}
            </a>
          </div>

          {/* Eye-Catching Free Driver Stay Highlight */}
          <div className="rounded-md bg-light-secondary-container border-2 border-light-primary text-light-on-surface px-gutter-md py-2.5 shadow-sm flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-8 rounded-[6px] bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                <Car className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-light-on-surface leading-tight">
                  Driver Stay is FREE
                </span>
                <span className="font-body text-label-sm text-light-on-secondary-container">
                  Complimentary stay for your accompanying driver with every group or room booking
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-[6px] bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-wider whitespace-nowrap shrink-0">
              ₹0 · Free
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={HOTEL_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shadow-sm whitespace-nowrap"
            >
              <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Call to Book</span>
            </a>

            <button
              type="button"
              onClick={onExploreRooms}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
            >
              <span>Explore Rooms &amp; Hall</span>
            </button>
          </div>

          {/* Key At-a-Glance Figures */}
          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                ₹1,700
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                VIP Non-AC start
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                ₹2,000
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                VIP AC start
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                ₹350/head
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Booking hall (10+)
              </span>
            </div>
          </div>
        </div>

        {/* Right Property & Location Card */}
        <div className="lg:col-span-6">
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <BrandLogo className="h-12 sm:h-14 w-auto" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                    {HOTEL_INFO.locationShort}
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface leading-tight">
                    {HOTEL_INFO.cardTitle}
                  </h2>
                </div>
              </div>
              <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                <Star className="w-[15px] h-[15px] fill-current" aria-hidden="true" />
                <span>{HOTEL_INFO.ratingSummary}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md py-gutter-md border-y border-light-outline-variant">
              <div className="flex items-start gap-gutter-sm">
                <MapPin className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Address
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {HOTEL_INFO.addressShort}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Phone className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Front Desk
                  </span>
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors tabular-nums"
                  >
                    {HOTEL_INFO.phoneDisplay}
                  </a>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {HOTEL_INFO.hoursSummary}
                  </span>
                  <div className="pt-1 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-on-surface">
                      Rates Enquiry &amp; Owner
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      {HOTEL_INFO.ownerRatesPhones.map((item, idx) => (
                        <span key={item.href} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span className="text-light-outline" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <a
                            href={item.href}
                            className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors tabular-nums"
                          >
                            {item.display}
                          </a>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-body text-body-md text-light-on-surface-variant">
                {HOTEL_INFO.routeNote}
              </span>
              <button
                type="button"
                onClick={onViewMap}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View Interactive Map</span>
                <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
