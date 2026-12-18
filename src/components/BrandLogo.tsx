import { HOTEL_INFO } from '../data/hotelData';

interface BrandLogoProps {
  className?: string;
  variant?: 'default' | 'footer';
}

export function BrandLogo({ className = 'h-11 w-auto', variant = 'default' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-[8px] bg-white ${
        variant === 'footer'
          ? 'px-2 py-1 border border-white/25 shadow-sm'
          : 'px-1 py-0.5'
      }`}
    >
      <img
        src="/src/assets/images/sahyadri_logo_clean_1797530960737.jpg"
        alt={`${HOTEL_INFO.name} logo`}
        referrerPolicy="no-referrer"
        className={`${className} object-contain block`}
      />
    </span>
  );
}
