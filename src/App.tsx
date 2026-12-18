import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HospitalitySection } from './components/HospitalitySection';
import { LocationSection } from './components/LocationSection';
import { BookingTab, RoomsSection } from './components/RoomsSection';
import { SpecialEventsSection } from './components/SpecialEventsSection';
import { ESTIMATOR_OPTIONS } from './data/hotelData';
import { useHotelPlacePhotos } from './hooks/useHotelPlacePhotos';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface HotelPageShellProps {
  hasMapsKey: boolean;
  quotaExceeded: boolean;
}

function HotelPageShell({ hasMapsKey, quotaExceeded }: HotelPageShellProps) {
  const [activeTab, setActiveTab] = useState<BookingTab>('rooms');
  const [selectedRoomId, setSelectedRoomId] = useState<string>('vip-ac');
  const [guests, setGuests] = useState<number>(2);
  const [nights, setNights] = useState<number>(2);

  const { photos, placeMapsUri, isLoading } = useHotelPlacePhotos(
    hasMapsKey && !quotaExceeded
  );

  const scrollToSection = (sectionId: string, block: ScrollLogicalPosition = 'start') => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block });
    }
  };

  const handleRoomChange = (roomId: string) => {
    setSelectedRoomId(roomId);
    const option = ESTIMATOR_OPTIONS.find((opt) => opt.id === roomId);
    if (option?.fixedGuests) {
      setGuests(option.fixedGuests);
    } else if (option?.allowedGuests && !option.allowedGuests.includes(guests)) {
      setGuests(option.allowedGuests.includes(4) ? 4 : option.allowedGuests[0]);
    }
  };

  const handleReserveCard = (roomId: string, preferredGuests?: number) => {
    setActiveTab('rooms');
    setSelectedRoomId(roomId);
    const option = ESTIMATOR_OPTIONS.find((opt) => opt.id === roomId);
    if (preferredGuests !== undefined) {
      setGuests(preferredGuests);
    } else if (option?.allowedGuests && !option.allowedGuests.includes(guests)) {
      setGuests(option.allowedGuests.includes(4) ? 4 : option.allowedGuests[0]);
    }
    scrollToSection('reserve', 'center');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header onBookNow={() => scrollToSection('reserve', 'center')} />

      <main id="top" className="flex-1">
        <HeroSection
          onExploreRooms={() => scrollToSection('rooms', 'start')}
          onViewMap={() => scrollToSection('location', 'start')}
        />

        <RoomsSection
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selectedRoomId={selectedRoomId}
          guests={guests}
          nights={nights}
          onRoomChange={handleRoomChange}
          onGuestsChange={setGuests}
          onNightsChange={setNights}
          onReserveCard={handleReserveCard}
          placePhotos={photos}
          placeMapsUri={placeMapsUri}
          photosLoading={isLoading}
        />

        <HospitalitySection />

        <SpecialEventsSection />

        <LocationSection useInteractiveSdkMap={hasMapsKey && !quotaExceeded} />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  if (!GOOGLE_MAPS_API_KEY) {
    return <HotelPageShell hasMapsKey={false} quotaExceeded={quotaExceeded} />;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      language="en"
      region="IN"
    >
      <HotelPageShell hasMapsKey={true} quotaExceeded={quotaExceeded} />
    </APIProvider>
  );
}
