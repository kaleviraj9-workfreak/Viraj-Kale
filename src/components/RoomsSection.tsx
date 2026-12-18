import { FormEvent, useMemo, useState } from 'react';
import {
  BadgeCheck,
  BadgePercent,
  Building2,
  Car,
  CheckCircle2,
  Phone,
  PiggyBank,
  Snowflake,
  Trees,
  Users,
  Wind,
} from 'lucide-react';
import {
  ESTIMATOR_OPTIONS,
  HOTEL_INFO,
  ROOM_CARDS,
  RoomCard,
  formatINR,
} from '../data/hotelData';
import type { PlacePhotoItem } from '../hooks/useHotelPlacePhotos';
import { RoomPhotoViewer } from './RoomPhotoViewer';

export type BookingTab = 'rooms' | 'hall';

interface HoldConfirmation {
  kind: BookingTab;
  summaryTitle: string;
  guests: number;
  durationCount: number;
  durationUnit: 'night' | 'day';
  totalFormatted: string;
}

interface RoomsSectionProps {
  activeTab: BookingTab;
  onTabChange: (tab: BookingTab) => void;
  selectedRoomId: string;
  guests: number;
  nights: number;
  onRoomChange: (roomId: string) => void;
  onGuestsChange: (guests: number) => void;
  onNightsChange: (nights: number) => void;
  onReserveCard: (roomId: string, preferredGuests?: number) => void;
  placePhotos: PlacePhotoItem[];
  placeMapsUri: string | null;
  photosLoading: boolean;
}

const HALL_RATE_PER_HEAD = 350;
const HALL_MIN_GUESTS = 11;
const HALL_PRESETS = [12, 15, 25, 40];

function RoomTierIcon({ iconName }: { iconName: RoomCard['iconName'] }) {
  switch (iconName) {
    case 'savings':
      return <PiggyBank className="w-[15px] h-[15px] text-light-secondary" aria-hidden="true" />;
    case 'air':
      return <Wind className="w-[15px] h-[15px] text-light-secondary" aria-hidden="true" />;
    case 'ac_unit':
      return <Snowflake className="w-[15px] h-[15px]" aria-hidden="true" />;
    case 'balcony':
      return <Trees className="w-[15px] h-[15px] text-light-secondary" aria-hidden="true" />;
  }
}

export function RoomsSection({
  activeTab,
  onTabChange,
  selectedRoomId,
  guests,
  nights,
  onRoomChange,
  onGuestsChange,
  onNightsChange,
  onReserveCard,
  placePhotos,
  placeMapsUri,
  photosLoading,
}: RoomsSectionProps) {
  const [hallGuestsInput, setHallGuestsInput] = useState<string>('15');
  const [hallDays, setHallDays] = useState<number>(1);
  const [holdConfirmation, setHoldConfirmation] = useState<HoldConfirmation | null>(() => {
    try {
      const saved = localStorage.getItem('hotel_sahyadri_last_hold');
      return saved ? (JSON.parse(saved) as HoldConfirmation) : null;
    } catch {
      return null;
    }
  });

  const selectedOption = useMemo(
    () => ESTIMATOR_OPTIONS.find((opt) => opt.id === selectedRoomId) ?? ESTIMATOR_OPTIONS[3],
    [selectedRoomId]
  );

  const estimatedRoomTotal = useMemo(() => {
    if (selectedOption.fixedGuests) {
      return selectedOption.baseRate * nights;
    }
    if (selectedOption.customRates) {
      const nightlyRate = selectedOption.customRates[guests] ?? selectedOption.baseRate;
      return nightlyRate * nights;
    }
    const effectiveGuests = Math.min(4, Math.max(2, guests));
    const nightlyRate =
      selectedOption.baseRate + (effectiveGuests - 2) * selectedOption.extraGuestRate;
    return nightlyRate * nights;
  }, [selectedOption, guests, nights]);

  const parsedHallGuests = Number.parseInt(hallGuestsInput, 10);
  const isHallGuestsValid =
    Number.isFinite(parsedHallGuests) && parsedHallGuests >= HALL_MIN_GUESTS && parsedHallGuests <= 500;
  const estimatedHallTotal = isHallGuestsValid
    ? parsedHallGuests * HALL_RATE_PER_HEAD * hallDays
    : 0;

  const handleRoomSelectChange = (newRoomId: string) => {
    onRoomChange(newRoomId);
    setHoldConfirmation(null);
  };

  const handleGuestsSelectChange = (newGuests: number) => {
    if (newGuests === 5) {
      if (selectedRoomId !== 'five-non-ac' && selectedRoomId !== 'five-ac') {
        const prefersAc = selectedRoomId === 'vip-ac' || selectedRoomId === 'deluxe-suite';
        onRoomChange(prefersAc ? 'five-ac' : 'five-non-ac');
      }
    } else if (newGuests === 6 && selectedRoomId !== 'budget-6') {
      onRoomChange('budget-6');
    } else if (
      (selectedRoomId === 'five-non-ac' || selectedRoomId === 'five-ac') &&
      newGuests !== 5
    ) {
      onRoomChange(selectedRoomId === 'five-ac' ? 'vip-ac' : 'vip-non-ac');
    }
    onGuestsChange(newGuests);
    setHoldConfirmation(null);
  };

  const handleNightsSelectChange = (newNights: number) => {
    onNightsChange(newNights);
    setHoldConfirmation(null);
  };

  const handleSubmitRoomHold = (e: FormEvent) => {
    e.preventDefault();
    const confirmation: HoldConfirmation = {
      kind: 'rooms',
      summaryTitle: selectedOption.shortName,
      guests,
      durationCount: nights,
      durationUnit: 'night',
      totalFormatted: formatINR(estimatedRoomTotal),
    };
    setHoldConfirmation(confirmation);
    try {
      localStorage.setItem('hotel_sahyadri_last_hold', JSON.stringify(confirmation));
    } catch {
      // ignore storage quota failures
    }
  };

  const handleSubmitHallHold = (e: FormEvent) => {
    e.preventDefault();
    if (!isHallGuestsValid) return;
    const confirmation: HoldConfirmation = {
      kind: 'hall',
      summaryTitle: 'Sahyadri Booking Hall (₹350/head)',
      guests: parsedHallGuests,
      durationCount: hallDays,
      durationUnit: 'day',
      totalFormatted: formatINR(estimatedHallTotal),
    };
    setHoldConfirmation(confirmation);
    try {
      localStorage.setItem('hotel_sahyadri_last_hold', JSON.stringify(confirmation));
    } catch {
      // ignore storage quota failures
    }
  };

  const handleClearHold = () => {
    setHoldConfirmation(null);
    try {
      localStorage.removeItem('hotel_sahyadri_last_hold');
    } catch {
      // ignore storage failures
    }
  };

  const isGuestOptionDisabled = (guestCount: number) => {
    if (guestCount === 5 || guestCount === 6) {
      return false;
    }
    if (selectedOption.allowedGuests) {
      return !selectedOption.allowedGuests.includes(guestCount);
    }
    return false;
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="rooms"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-section"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        {/* Section Heading + Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Transparent Nightly Tariffs &amp; Hall Bookings
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {activeTab === 'rooms'
                ? 'Rooms crafted for groups of 2 to 6'
                : 'Booking Hall for groups of more than 10'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {activeTab === 'rooms'
                ? 'Browse photos from our Google Maps listing and choose from budget 4- and 6-person rooms or spacious VIP Non-AC, VIP AC, and 5-person stays.'
                : 'Host family gatherings, trekker briefings, or group meals in our Ghodegaon hall at ₹350 per head for parties larger than 10 guests.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Accommodation and Hall Options"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-[10px] bg-light-surface-container border border-light-outline-variant shrink-0 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'rooms'}
              onClick={() => {
                onTabChange('rooms');
                setHoldConfirmation(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] font-label text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                activeTab === 'rooms'
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Room Stays (2–6)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hall'}
              onClick={() => {
                onTabChange('hall');
                setHoldConfirmation(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] font-label text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                activeTab === 'hall'
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Booking Hall (10+ · ₹350/head)</span>
            </button>
          </div>
        </div>

        {/* Eye-Catching Highlights: Prices Negotiable & Free Driver Stay */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          <div className="lg:col-span-8 rounded-md bg-light-secondary-container text-light-on-surface border border-light-secondary/35 px-gutter-lg py-gutter-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-start sm:items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-[8px] bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                <BadgePercent className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-title-lg text-light-on-surface leading-tight">
                  Prices Negotiable — Flexible Group &amp; Multi-Night Rates
                </span>
                <span className="font-body text-body-md text-light-on-secondary-container">
                  Speak directly with our front desk or owners for seasonal offers, group stays, and hall packages.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              {HOTEL_INFO.ownerRatesPhones.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap shadow-sm"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">{item.display}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-md bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md shadow-sm flex items-center justify-between gap-gutter-md">
            <div className="flex items-start gap-gutter-sm">
              <span className="w-10 h-10 rounded-[8px] bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
                <Car className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-headline text-title-lg leading-tight">
                  Driver Stay is FREE
                </span>
                <span className="font-body text-label-sm opacity-90 text-pretty">
                  Complimentary driver stay &amp; parking when you book rooms or the hall.
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-[6px] bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm uppercase tracking-wider whitespace-nowrap shrink-0">
              ₹0
            </span>
          </div>
        </div>

        {activeTab === 'rooms' ? (
          /* 4-Category Room Cards Grid (2x2 on desktop) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {ROOM_CARDS.map((room) => (
              <article
                key={room.id}
                className={`h-full rounded-md bg-light-surface-container-lowest overflow-hidden flex flex-col justify-between ${
                  room.featured
                    ? 'border-2 border-light-primary shadow-md'
                    : 'border border-light-outline-variant shadow-sm'
                }`}
              >
                <div className="flex flex-col">
                  {/* Live Photos from Google Maps Listing */}
                  <RoomPhotoViewer
                    photos={placePhotos}
                    initialIndex={room.defaultPhotoSlot}
                    title={room.title}
                    isLoading={photosLoading}
                    placeMapsUri={placeMapsUri}
                  />

                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full font-label text-label-sm ${
                          room.featured
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant'
                        }`}
                      >
                        <RoomTierIcon iconName={room.iconName} />
                        <span>{room.categoryLabel}</span>
                      </span>
                    </div>

                    <header className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {room.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {room.description}
                      </p>
                    </header>

                    {room.pricingMode === 'split-fixed' && room.splitRates ? (
                      <div className="grid grid-cols-2 gap-gutter-md py-gutter-sm border-y border-light-outline-variant">
                        {room.splitRates.map((split, idx) => (
                          <div
                            key={split.estimatorId}
                            className={`flex flex-col gap-gutter-xs ${
                              idx === 1 ? 'pl-gutter-md border-l border-light-outline-variant' : ''
                            }`}
                          >
                            <span className="font-label text-label-sm text-light-on-surface-variant">
                              {split.label}
                            </span>
                            <div className="flex items-center gap-gutter-xs">
                              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                                {formatINR(split.rate)}
                              </span>
                              <span className="font-body text-body-md text-light-on-surface-variant">
                                / night
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : room.pricingMode === 'suite-and-five' &&
                      room.tieredPricing &&
                      room.fivePersonRates ? (
                      <div className="flex flex-col gap-gutter-sm py-gutter-sm border-y border-light-outline-variant">
                        <div className="flex flex-col gap-gutter-xs">
                          <div className="flex items-center gap-gutter-sm">
                            <span className="font-label text-label-sm text-light-on-surface-variant">
                              {room.tieredPricing.baseGuests} Guests
                            </span>
                            <span className="font-headline text-headline-md text-light-primary tabular-nums">
                              {formatINR(room.tieredPricing.baseRate)}
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant">
                              / night
                            </span>
                          </div>
                          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                            {room.tieredPricing.extraSummary}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                          {room.fivePersonRates.map((fiveRate, idx) => (
                            <div
                              key={fiveRate.estimatorId}
                              className={`flex flex-col gap-gutter-xs ${
                                idx === 1 ? 'pl-gutter-md border-l border-light-outline-variant' : ''
                              }`}
                            >
                              <span className="font-label text-label-sm text-light-on-surface-variant">
                                {fiveRate.label}
                              </span>
                              <div className="flex items-center gap-gutter-xs">
                                <span className="font-headline text-title-lg text-light-primary tabular-nums">
                                  {formatINR(fiveRate.rate)}
                                </span>
                                <span className="font-body text-body-md text-light-on-surface-variant">
                                  / night
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : room.tieredPricing ? (
                      <div className="flex flex-col gap-gutter-xs py-gutter-sm border-y border-light-outline-variant">
                        <div className="flex items-center gap-gutter-sm">
                          <span className="font-label text-label-sm text-light-on-surface-variant">
                            {room.tieredPricing.baseGuests} Guests
                          </span>
                          <span className="font-headline text-headline-md text-light-primary tabular-nums">
                            {formatINR(room.tieredPricing.baseRate)}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant">
                            / night
                          </span>
                        </div>
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          {room.tieredPricing.extraSummary}
                        </span>
                      </div>
                    ) : null}

                    <ul className="flex flex-col gap-gutter-sm">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface"
                        >
                          <CheckCircle2
                            className="w-[18px] h-[18px] text-light-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {room.pricingMode === 'split-fixed' && room.splitRates ? (
                  <footer className="p-gutter-lg pt-0 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    {room.splitRates.map((split) => (
                      <button
                        key={split.estimatorId}
                        type="button"
                        onClick={() => {
                          setHoldConfirmation(null);
                          onReserveCard(split.estimatorId, split.guests);
                        }}
                        className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded-[8px] bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
                      >
                        <span>{split.buttonLabel}</span>
                      </button>
                    ))}
                  </footer>
                ) : room.pricingMode === 'suite-and-five' &&
                  room.tieredPricing &&
                  room.fivePersonRates ? (
                  <footer className="p-gutter-lg pt-0 flex flex-col gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setHoldConfirmation(null);
                        onReserveCard(room.tieredPricing!.estimatorId);
                      }}
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
                    >
                      <span>{room.tieredPricing.buttonLabel}</span>
                    </button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                      {room.fivePersonRates.map((fiveRate) => (
                        <button
                          key={fiveRate.estimatorId}
                          type="button"
                          onClick={() => {
                            setHoldConfirmation(null);
                            onReserveCard(fiveRate.estimatorId, fiveRate.guests);
                          }}
                          className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-[8px] bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
                        >
                          <span>{fiveRate.buttonLabel}</span>
                        </button>
                      ))}
                    </div>
                  </footer>
                ) : room.tieredPricing ? (
                  <footer className="p-gutter-lg pt-0">
                    <button
                      type="button"
                      onClick={() => {
                        setHoldConfirmation(null);
                        onReserveCard(room.tieredPricing!.estimatorId);
                      }}
                      className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] font-label text-label-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap ${
                        room.featured
                          ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                          : 'bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary'
                      }`}
                    >
                      <span>{room.tieredPricing.buttonLabel}</span>
                    </button>
                  </footer>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          /* Booking Hall Card (More than 10 People · ₹350/head) */
          <article className="rounded-md bg-light-surface-container-lowest border-2 border-light-primary shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {(photosLoading || placePhotos.length > 0) && (
              <div className="lg:col-span-5 flex flex-col">
                <div className="h-full flex flex-col justify-between bg-light-surface-container-low">
                  <RoomPhotoViewer
                    photos={placePhotos}
                    initialIndex={0}
                    title="Sahyadri Booking Hall"
                    isLoading={photosLoading}
                    placeMapsUri={placeMapsUri}
                  />
                  <div className="p-gutter-md border-t border-light-outline-variant text-light-on-surface-variant font-body text-label-sm">
                    Photos sourced from Hotel Sahyadri&apos;s Google Maps listing · Use arrows to browse property spaces
                  </div>
                </div>
              </div>
            )}

            <div
              className={`${
                photosLoading || placePhotos.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
              } p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    <Building2 className="w-[15px] h-[15px]" aria-hidden="true" />
                    <span>Group Hall · More than 10 Guests (11+)</span>
                  </span>
                  <span className="font-label text-label-sm text-light-primary">
                    Prices Negotiable
                  </span>
                </div>

                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
                    Sahyadri Booking Hall
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Ideal for trekking clubs, family reunions, Bhimashankar pilgrim groups, and community get-togethers with more than 10 guests.
                  </p>
                </header>

                <div className="flex flex-wrap items-baseline gap-gutter-sm py-gutter-sm border-y border-light-outline-variant">
                  <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums">
                    ₹350
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface-variant">
                    / head (for 11+ guests)
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <CheckCircle2 className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
                    <span>Available whenever group exceeds 10 people</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <CheckCircle2 className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
                    <span>Flexible floor seating &amp; group dining setup</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <CheckCircle2 className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
                    <span>Fresh Maharashtrian meals &amp; tea on request</span>
                  </li>
                  <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <CheckCircle2 className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
                    <span>Dedicated coach &amp; car parking included</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={scrollToEstimator}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Estimate Hall Booking</span>
                </button>
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call for Hall Dates</span>
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Interactive Direct Stay & Booking Hall Estimator */}
        <div
          id="reserve"
          className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-gutter-lg md:p-gutter-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                  Direct Desk Reservation
                </span>
                <span className="font-label text-label-sm text-light-primary">
                  Prices Negotiable
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {activeTab === 'rooms' ? 'Estimate your group stay' : 'Estimate your hall booking'}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {activeTab === 'rooms'
                  ? 'Select a room, group size (2–6 guests), and nights. Pay directly at the front desk upon arrival.'
                  : 'Enter total guests (11 or more) at ₹350 per head. Call the desk to customize meals and group pricing.'}
              </p>

              {/* Selected Room / Hall Preview Photo */}
              <div className="pt-gutter-xs">
                <RoomPhotoViewer
                  compact
                  photos={placePhotos}
                  initialIndex={activeTab === 'rooms' ? selectedOption.photoSlotIndex : 0}
                  title={activeTab === 'rooms' ? selectedOption.shortName : 'Sahyadri Booking Hall'}
                  isLoading={photosLoading}
                  placeMapsUri={placeMapsUri}
                />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              {/* Quick Mode Switch inside Estimator */}
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Booking Type
                </span>
                <div className="inline-flex items-center gap-1 p-1 rounded-[8px] bg-light-surface-container-low border border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => {
                      onTabChange('rooms');
                      setHoldConfirmation(null);
                    }}
                    className={`px-3 py-1.5 rounded-[6px] font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === 'rooms'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface hover:text-light-primary'
                    }`}
                  >
                    Room Stays (2–6)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onTabChange('hall');
                      setHoldConfirmation(null);
                    }}
                    className={`px-3 py-1.5 rounded-[6px] font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === 'hall'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface hover:text-light-primary'
                    }`}
                  >
                    Booking Hall (10+ · ₹350/head)
                  </button>
                </div>
              </div>

              {activeTab === 'rooms' ? (
                <form
                  onSubmit={handleSubmitRoomHold}
                  className="grid grid-cols-1 sm:grid-cols-5 gap-gutter-md items-end"
                >
                  <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                    <span className="font-label text-label-sm text-light-on-surface">
                      Selected Room
                    </span>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => handleRoomSelectChange(e.target.value)}
                      className="rounded-[8px] border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    >
                      {ESTIMATOR_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface">
                      Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => handleGuestsSelectChange(Number(e.target.value))}
                      className="rounded-[8px] border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    >
                      <option value={2} disabled={isGuestOptionDisabled(2)}>
                        2 Guests
                      </option>
                      <option value={3} disabled={isGuestOptionDisabled(3)}>
                        3 Guests
                      </option>
                      <option value={4} disabled={isGuestOptionDisabled(4)}>
                        4 Guests
                      </option>
                      <option value={5} disabled={isGuestOptionDisabled(5)}>
                        5 Guests
                      </option>
                      <option value={6} disabled={isGuestOptionDisabled(6)}>
                        6 Guests
                      </option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface">
                      Nights
                    </span>
                    <select
                      value={nights}
                      onChange={(e) => handleNightsSelectChange(Number(e.target.value))}
                      className="rounded-[8px] border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    >
                      <option value={1}>1 Night</option>
                      <option value={2}>2 Nights</option>
                      <option value={3}>3 Nights</option>
                      <option value={4}>4 Nights</option>
                    </select>
                  </label>

                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Estimated Total
                    </span>
                    <div className="flex items-center justify-between gap-gutter-sm px-3 py-2 rounded-[8px] bg-light-surface-container-low border border-light-outline-variant">
                      <span className="font-headline text-title-lg text-light-primary tabular-nums">
                        {formatINR(estimatedRoomTotal)}
                      </span>
                      <button
                        type="submit"
                        className="font-label text-label-sm text-light-primary underline hover:text-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                      >
                        Hold
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <form
                  onSubmit={handleSubmitHallHold}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-gutter-md items-end">
                    <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                      <span className="font-label text-label-sm text-light-on-surface">
                        Group Headcount (Min 11 People)
                      </span>
                      <input
                        type="number"
                        min={11}
                        max={500}
                        value={hallGuestsInput}
                        onChange={(e) => {
                          setHallGuestsInput(e.target.value);
                          setHoldConfirmation(null);
                        }}
                        className="rounded-[8px] border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                        placeholder="e.g. 15"
                      />
                    </label>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface">
                        Per Head
                      </span>
                      <div className="px-3 py-2.5 rounded-[8px] bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface tabular-nums">
                        ₹350
                      </div>
                    </div>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface">
                        Days
                      </span>
                      <select
                        value={hallDays}
                        onChange={(e) => {
                          setHallDays(Number(e.target.value));
                          setHoldConfirmation(null);
                        }}
                        className="rounded-[8px] border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      >
                        <option value={1}>1 Day</option>
                        <option value={2}>2 Days</option>
                        <option value={3}>3 Days</option>
                        <option value={4}>4 Days</option>
                      </select>
                    </label>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Estimated Total
                      </span>
                      <div className="flex items-center justify-between gap-gutter-sm px-3 py-2 rounded-[8px] bg-light-surface-container-low border border-light-outline-variant">
                        <span className="font-headline text-title-lg text-light-primary tabular-nums">
                          {isHallGuestsValid ? formatINR(estimatedHallTotal) : '—'}
                        </span>
                        <button
                          type="submit"
                          disabled={!isHallGuestsValid}
                          className="font-label text-label-sm text-light-primary underline hover:text-light-primary-container disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                        >
                          Hold
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
                        Quick presets:
                      </span>
                      {HALL_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setHallGuestsInput(String(preset));
                            setHoldConfirmation(null);
                          }}
                          className={`px-2.5 py-1 rounded-[6px] font-label text-label-sm border transition-colors tabular-nums cursor-pointer ${
                            parsedHallGuests === preset
                              ? 'bg-light-primary text-light-on-primary border-light-primary'
                              : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                          }`}
                        >
                          {preset} Guests
                        </button>
                      ))}
                    </div>

                    {!isHallGuestsValid && (
                      <p className="font-body text-label-sm text-light-error" role="alert">
                        Booking Hall requires more than 10 guests (minimum 11 people).
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>

          {holdConfirmation && (
            <div
              role="status"
              aria-live="polite"
              className="mt-gutter-md pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm font-body text-body-md text-success"
            >
              <p className="flex items-center gap-gutter-sm">
                <BadgeCheck className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>
                  Request noted for {holdConfirmation.summaryTitle} ({holdConfirmation.guests} guests,{' '}
                  {holdConfirmation.durationCount}{' '}
                  {holdConfirmation.durationUnit}
                  {holdConfirmation.durationCount > 1 ? 's' : ''},{' '}
                  <span className="tabular-nums">{holdConfirmation.totalFormatted}</span> total — prices negotiable). Call{' '}
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="underline font-bold hover:opacity-80 tabular-nums"
                  >
                    {HOTEL_INFO.phoneDisplay}
                  </a>{' '}
                  to confirm availability.
                </span>
              </p>
              <button
                type="button"
                onClick={handleClearHold}
                className="font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
