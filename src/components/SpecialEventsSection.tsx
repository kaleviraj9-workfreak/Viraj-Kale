import { PartyPopper, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export function SpecialEventsSection() {
  return (
    <section
      id="special-events"
      aria-labelledby="special-events-heading"
      className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pb-section"
    >
      <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-gutter-lg md:px-gutter-xl md:py-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
        <div className="flex items-start gap-gutter-md">
          <div
            className="w-11 h-11 rounded-[8px] bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <PartyPopper className="w-5 h-5" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Special Events &amp; Room Decor
            </span>
            <h2
              id="special-events-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Celebration &amp; Balloon Decoration
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl text-pretty">
              During special events, custom room decorations—including balloons and festive setups—can be added to your room upon request. Extra charges apply based on the occasion and decor choice.
            </p>
          </div>
        </div>

        <a
          href={HOTEL_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shadow-sm whitespace-nowrap shrink-0 self-start md:self-center"
        >
          <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>Request Room Decor</span>
        </a>
      </div>
    </section>
  );
}
