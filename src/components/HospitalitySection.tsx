import { CheckCircle2, Droplets, Footprints, Utensils, Wifi } from 'lucide-react';
import { HOSPITALITY_FEATURES, HospitalityFeature } from '../data/hotelData';

function HospitalityIcon({ iconName }: { iconName: HospitalityFeature['iconName'] }) {
  switch (iconName) {
    case 'restaurant':
      return <Utensils className="w-[22px] h-[22px] text-light-primary shrink-0" aria-hidden="true" />;
    case 'hiking':
      return <Footprints className="w-[22px] h-[22px] text-light-primary shrink-0" aria-hidden="true" />;
    case 'water_drop':
      return <Droplets className="w-[22px] h-[22px] text-light-primary shrink-0" aria-hidden="true" />;
    case 'wifi':
      return <Wifi className="w-[22px] h-[22px] text-light-primary shrink-0" aria-hidden="true" />;
  }
}

export function HospitalitySection() {
  return (
    <section
      id="hospitality"
      className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
            Sahyadri Hospitality
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Thoughtful comforts after every trail
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Whether you are arriving for a weekend trek or a quiet hillside reset, our small team keeps the essentials effortless from early morning tea to late-evening dinner.
          </p>

          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-start gap-gutter-sm mt-gutter-xs">
            <CheckCircle2
              className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Towels &amp; Soaps Policy
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Towels and soaps are provided free with your stay. Extra towels or soaps are chargeable and not provided without additional payment.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          {HOSPITALITY_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <header className="flex items-center gap-gutter-sm">
                <HospitalityIcon iconName={feature.iconName} />
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {feature.title}
                </h3>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
