export interface EstimatorRoomOption {
  id: string;
  label: string;
  shortName: string;
  baseRate: number;
  extraGuestRate: number;
  fixedGuests?: number;
  allowedGuests?: number[];
  customRates?: Record<number, number>;
  photoSlotIndex: number;
}

export interface RoomCard {
  id: string;
  categoryLabel: string;
  iconName: 'savings' | 'air' | 'ac_unit' | 'balcony';
  title: string;
  description: string;
  featured?: boolean;
  defaultPhotoSlot: number;
  pricingMode: 'split-fixed' | 'tiered' | 'suite-and-five';
  splitRates?: {
    label: string;
    rate: number;
    guests: number;
    estimatorId: string;
    buttonLabel: string;
  }[];
  tieredPricing?: {
    baseGuests: number;
    baseRate: number;
    extraSummary: string;
    estimatorId: string;
    buttonLabel: string;
  };
  fivePersonRates?: {
    label: string;
    rate: number;
    guests: number;
    estimatorId: string;
    buttonLabel: string;
  }[];
  amenities: string[];
}

export interface HospitalityFeature {
  id: string;
  iconName: 'restaurant' | 'hiking' | 'water_drop' | 'wifi';
  title: string;
  description: string;
}

export const HOTEL_INFO = {
  name: 'Hotel Sahyadri',
  subtitle: 'Western Ghats Retreat',
  locationShort: 'Ghodegaon · Bhimashankar Road',
  cardTitle: 'Hotel Sahyadri, Ghodegaon',
  ratingSummary: '4.0 · 279+ Reviews',
  addressShort: 'Bhimashankar - Manchar Rd, Dhondmal Shindewadi, Ghodegaon 412408',
  addressFull: 'Bhimashankar - Manchar Rd, Dhondmal Shindewadi, Ghodegaon, Maharashtra 412408',
  regionSummary: 'Ghodegaon, Pune District, Maharashtra',
  phoneDisplay: '+91 86058 10625',
  phoneHref: 'tel:+918605810625',
  ownerRatesPhones: [
    { display: '+91 94031 62333', href: 'tel:+919403162333' },
    { display: '+91 99217 50909', href: 'tel:+919921750909' },
  ],
  hoursSummary: 'Check-in 12:00 PM · Check-out 10:00 AM',
  hoursFooter: 'Check-in: 12:00 PM · Check-out: 10:00 AM',
  diningHoursFooter: 'Food & Snacks: Starting from 6:15 AM',
  routeNote: 'Convenient stopover on the Bhimashankar – Manchar route.',
  coordinates: {
    lat: 19.0514778,
    lng: 73.8320812,
  },
  mapsShareUrl: 'https://maps.app.goo.gl/9JLUjZAo2Sm2vCAh9',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hotel+Sahyadri+Bhimashankar+Manchar+Rd+Dhondmal+Shindewadi+Ghodegaon+Maharashtra+412408',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Hotel+Sahyadri,+Bhimashankar+-+Manchar+Rd,+Dhondmal+Shindewadi,+Ghodegaon,+Maharashtra+412408&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const ESTIMATOR_OPTIONS: EstimatorRoomOption[] = [
  {
    id: 'budget-4',
    label: 'Budget Group Room (4 Guests) — ₹1,600',
    shortName: 'Budget Group Room (4 Guests)',
    baseRate: 1600,
    extraGuestRate: 0,
    fixedGuests: 4,
    allowedGuests: [4],
    photoSlotIndex: 0,
  },
  {
    id: 'budget-6',
    label: 'Budget Group Room (6 Guests) — ₹2,400',
    shortName: 'Budget Group Room (6 Guests)',
    baseRate: 2400,
    extraGuestRate: 0,
    fixedGuests: 6,
    allowedGuests: [6],
    photoSlotIndex: 0,
  },
  {
    id: 'vip-non-ac',
    label: 'VIP Non-AC Room — ₹1,700+',
    shortName: 'VIP Non-AC Room',
    baseRate: 1700,
    extraGuestRate: 250,
    allowedGuests: [2, 3, 4],
    photoSlotIndex: 1,
  },
  {
    id: 'vip-ac',
    label: 'VIP AC Room — ₹2,000+',
    shortName: 'VIP AC Room',
    baseRate: 2000,
    extraGuestRate: 300,
    allowedGuests: [2, 3, 4],
    photoSlotIndex: 2,
  },
  {
    id: 'deluxe-suite',
    label: 'Sahyadri Deluxe Suite (2 or 4 Guests) — ₹2,600+',
    shortName: 'Sahyadri Deluxe Suite',
    baseRate: 2600,
    extraGuestRate: 0,
    allowedGuests: [2, 4],
    customRates: {
      2: 2600,
      4: 3400,
    },
    photoSlotIndex: 3,
  },
  {
    id: 'five-non-ac',
    label: '5-Person Room (Non-AC) — ₹3,000',
    shortName: '5-Person Room (Non-AC)',
    baseRate: 3000,
    extraGuestRate: 0,
    fixedGuests: 5,
    allowedGuests: [5],
    photoSlotIndex: 3,
  },
  {
    id: 'five-ac',
    label: '5-Person Room (AC) — ₹3,500',
    shortName: '5-Person Room (AC)',
    baseRate: 3500,
    extraGuestRate: 0,
    fixedGuests: 5,
    allowedGuests: [5],
    photoSlotIndex: 3,
  },
];

export const ROOM_CARDS: RoomCard[] = [
  {
    id: 'budget-group',
    categoryLabel: 'Budget · 4 or 6 Guests',
    iconName: 'savings',
    title: 'Budget Group Room',
    description:
      'Practical, spotless multi-bed accommodation ideal for trekking groups, friends, and families on a budget.',
    defaultPhotoSlot: 0,
    pricingMode: 'split-fixed',
    splitRates: [
      {
        label: '4-Person Room',
        rate: 1600,
        guests: 4,
        estimatorId: 'budget-4',
        buttonLabel: 'Reserve 4-Person',
      },
      {
        label: '6-Person Room',
        rate: 2400,
        guests: 6,
        estimatorId: 'budget-6',
        buttonLabel: 'Reserve 6-Person',
      },
    ],
    amenities: [
      'Dedicated 4-bed or 6-bed room configuration',
      'Ceiling fans, cross-ventilation & clean linens',
      'Attached bath with 24/7 hot water',
      'Complimentary Wi-Fi & group parking',
    ],
  },
  {
    id: 'vip-non-ac',
    categoryLabel: 'Non-AC · 2–4 Guests',
    iconName: 'air',
    title: 'VIP Non-AC Room',
    description:
      'Naturally cross-ventilated corner room with a ceiling fan and hill-breeze balcony.',
    defaultPhotoSlot: 1,
    pricingMode: 'tiered',
    tieredPricing: {
      baseGuests: 2,
      baseRate: 1700,
      extraSummary: '3 Guests: ₹1,950 · 4 Guests: ₹2,200 / night',
      estimatorId: 'vip-non-ac',
      buttonLabel: 'Reserve VIP Non-AC',
    },
    amenities: [
      'Sleeps 2–4 guests (King + extra bedding)',
      'Louvered windows & ceiling fan',
      'Private sit-out & 24/7 hot water',
      'Complimentary Wi-Fi & parking',
    ],
  },
  {
    id: 'vip-ac',
    categoryLabel: 'Most Popular · AC · 2–4 Guests',
    iconName: 'ac_unit',
    title: 'VIP AC Room',
    description:
      'Climate-controlled comfort with warm timber interiors, ideal after sunny afternoon treks.',
    featured: true,
    defaultPhotoSlot: 2,
    pricingMode: 'tiered',
    tieredPricing: {
      baseGuests: 2,
      baseRate: 2000,
      extraSummary: '3 Guests: ₹2,300 · 4 Guests: ₹2,600 / night',
      estimatorId: 'vip-ac',
      buttonLabel: 'Reserve VIP AC',
    },
    amenities: [
      'Sleeps 2–4 guests (Plush King + extra bed)',
      'Whisper-quiet split air conditioning',
      'Morning masala chai & kettle service',
      'Garden view & 24/7 hot water',
    ],
  },
  {
    id: 'deluxe-suite',
    categoryLabel: 'Suite & 5-Person · 2, 4 or 5 Guests',
    iconName: 'balcony',
    title: 'Sahyadri Deluxe Suite',
    description:
      'Extra lounge space and a private valley-facing terrace, plus spacious 5-person Non-AC and AC stays.',
    defaultPhotoSlot: 3,
    pricingMode: 'suite-and-five',
    tieredPricing: {
      baseGuests: 2,
      baseRate: 2600,
      extraSummary: '4 Guests: ₹3,400 / night',
      estimatorId: 'deluxe-suite',
      buttonLabel: 'Reserve Deluxe Suite',
    },
    fivePersonRates: [
      {
        label: '5 Guests (Non-AC)',
        rate: 3000,
        guests: 5,
        estimatorId: 'five-non-ac',
        buttonLabel: 'Reserve 5 Non-AC',
      },
      {
        label: '5 Guests (AC)',
        rate: 3500,
        guests: 5,
        estimatorId: 'five-ac',
        buttonLabel: 'Reserve 5 AC',
      },
    ],
    amenities: [
      'Sleeps 2, 4, or 5 guests (King + extra bedding)',
      'AC or Non-AC options & panoramic ridge balcony',
      'Complimentary breakfast for all guests',
      'Priority late check-out on request',
    ],
  },
];

export const HOSPITALITY_FEATURES: HospitalityFeature[] = [
  {
    id: 'dining',
    iconName: 'restaurant',
    title: 'Food & Snacks from 6:15 AM',
    description:
      'Fresh food and snacks starting from 6:15 AM—including hot breakfast, Maharashtrian thalis, and evening chai on the verandah.',
  },
  {
    id: 'trailhead',
    iconName: 'hiking',
    title: 'Trailhead Guidance',
    description:
      'Local route tips, packable morning snacks from 6:15 AM, and secure parking while you explore nearby forts.',
  },
  {
    id: 'hot-water',
    iconName: 'water_drop',
    title: '24/7 Hot Water',
    description:
      'Solar-heated and backup hot water available around the clock in all VIP Non-AC and AC rooms.',
  },
  {
    id: 'wifi',
    iconName: 'wifi',
    title: 'Reliable Fiber Wi-Fi',
    description:
      'Dedicated hillside fiber connectivity in every room so you can check maps or share photos effortlessly.',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
