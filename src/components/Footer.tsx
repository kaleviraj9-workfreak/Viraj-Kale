import { HOTEL_INFO } from '../data/hotelData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm items-start">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <BrandLogo variant="footer" className="h-12 w-auto" />
            <span className="font-headline text-headline-md text-light-inverse-on-surface">
              {HOTEL_INFO.name}
            </span>
          </div>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-85 text-pretty">
            Warm, spotless rooms for two on Bhimashankar – Manchar Road, Ghodegaon.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-inverse-on-surface">
            Address &amp; Hours
          </span>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-85">
            {HOTEL_INFO.addressFull}
          </p>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-85 tabular-nums">
            {HOTEL_INFO.hoursFooter}
          </p>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-85 tabular-nums">
            {HOTEL_INFO.diningHoursFooter}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-inverse-on-surface">
            Front Desk &amp; Owner
          </span>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-90">
            Front Desk:{' '}
            <a
              href={HOTEL_INFO.phoneHref}
              className="hover:opacity-100 underline-offset-2 hover:underline tabular-nums"
            >
              {HOTEL_INFO.phoneDisplay}
            </a>
          </p>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-90">
            Rates &amp; Owner:{' '}
            {HOTEL_INFO.ownerRatesPhones.map((item, idx) => (
              <span key={item.href}>
                {idx > 0 && ' · '}
                <a
                  href={item.href}
                  className="hover:opacity-100 underline-offset-2 hover:underline tabular-nums"
                >
                  {item.display}
                </a>
              </span>
            ))}
          </p>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-85 pt-1">
            {HOTEL_INFO.regionSummary}
          </p>
        </div>
      </div>
    </footer>
  );
}
