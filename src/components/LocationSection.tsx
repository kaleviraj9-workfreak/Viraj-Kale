import { AdvancedMarker, Map as GoogleMap, Pin } from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface LocationSectionProps {
  useInteractiveSdkMap: boolean;
}

function InteractiveGoogleMap() {
  return (
    <GoogleMap
      defaultCenter={HOTEL_INFO.coordinates}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-80 md:h-96"
    >
      <AdvancedMarker position={HOTEL_INFO.coordinates} title={HOTEL_INFO.name}>
        <Pin background="#0E3B2B" borderColor="#5AD29E" glyphColor="#ECF5F0" />
      </AdvancedMarker>
    </GoogleMap>
  );
}

export function LocationSection({ useInteractiveSdkMap }: LocationSectionProps) {
  return (
    <section
      id="location"
      className="bg-light-surface-container-low border-t border-light-outline-variant py-section"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
            Find Us in Ghodegaon
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            On Bhimashankar – Manchar Road
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Located in Dhondmal Shindewadi, Ghodegaon, with easy road access for travelers heading toward Bhimashankar and Manchar.
          </p>

          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex items-start gap-gutter-sm">
              <MapPin
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-body-md text-light-on-surface">
                {HOTEL_INFO.addressFull}
              </span>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <Phone
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Front Desk:
                  </span>
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors tabular-nums"
                  >
                    {HOTEL_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Rates &amp; Owner:
                  </span>
                  {HOTEL_INFO.ownerRatesPhones.map((item, idx) => (
                    <span key={item.href} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span className="text-light-outline" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <a
                        href={item.href}
                        className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors tabular-nums"
                      >
                        {item.display}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-gutter-sm">
            <a
              href={HOTEL_INFO.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <Navigation className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm h-80 md:h-96">
            {useInteractiveSdkMap ? (
              <InteractiveGoogleMap />
            ) : (
              <iframe
                title="Interactive Google Map of Hotel Sahyadri in Ghodegaon, Maharashtra"
                src={HOTEL_INFO.mapsEmbedUrl}
                className="w-full h-80 md:h-96 border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
