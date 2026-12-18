import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import type { PlacePhotoItem } from '../hooks/useHotelPlacePhotos';

interface RoomPhotoViewerProps {
  photos: PlacePhotoItem[];
  initialIndex?: number;
  title: string;
  isLoading?: boolean;
  placeMapsUri?: string | null;
  compact?: boolean;
}

export function RoomPhotoViewer({
  photos,
  initialIndex = 0,
  title,
  isLoading = false,
  placeMapsUri,
  compact = false,
}: RoomPhotoViewerProps) {
  const [activeOffset, setActiveOffset] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveOffset(0);
  }, [initialIndex]);

  const totalPhotos = photos.length;
  const resolvedIndex = totalPhotos > 0 ? (initialIndex + activeOffset) % totalPhotos : 0;
  const currentPhoto = totalPhotos > 0 ? photos[resolvedIndex] : null;
  const isImageBroken = currentPhoto ? Boolean(failedUrls[currentPhoto.url]) : false;
  const listingHref = currentPhoto?.googleMapsUri ?? placeMapsUri ?? HOTEL_INFO.mapsShareUrl;

  const handlePrev = () => {
    if (totalPhotos <= 1) return;
    setActiveOffset((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const handleNext = () => {
    if (totalPhotos <= 1) return;
    setActiveOffset((prev) => (prev + 1) % totalPhotos);
  };

  if (isLoading) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-light-surface-container animate-pulse flex items-center justify-center ${
          compact ? 'aspect-[16/9] rounded-[8px]' : 'aspect-[16/10]'
        }`}
        aria-label={`Loading photos for ${title}`}
      >
        <div className="flex flex-col items-center gap-1.5 text-light-on-surface-variant opacity-70">
          <ImageIcon className="w-6 h-6" aria-hidden="true" />
          <span className="font-label text-label-sm">Checking Google Maps photos…</span>
        </div>
      </div>
    );
  }

  if (!currentPhoto || isImageBroken) {
    return null;
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-light-surface-container group ${
        compact ? 'aspect-[16/9] rounded-[8px] border border-light-outline-variant' : 'aspect-[16/10]'
      }`}
    >
      <img
        src={currentPhoto.url}
        alt={`${title} at ${HOTEL_INFO.name} (${resolvedIndex + 1} of ${totalPhotos})`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() =>
          setFailedUrls((prev) => ({
            ...prev,
            [currentPhoto.url]: true,
          }))
        }
        className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
      />

      {/* Measured scrim for attribution & controls */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
        aria-hidden="true"
      />

      {totalPhotos > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous photo for ${title}`}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 text-white hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next photo for ${title}`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 text-white hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </>
      )}

      <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-white text-[11px] leading-tight">
        <div className="flex items-center gap-2 min-w-0">
          {totalPhotos > 1 && (
            <span className="px-1.5 py-0.5 rounded bg-black/55 font-mono tabular-nums shrink-0">
              {resolvedIndex + 1}/{totalPhotos}
            </span>
          )}
          {currentPhoto.authorName ? (
            currentPhoto.authorUri ? (
              <a
                href={currentPhoto.authorUri}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate hover:underline opacity-95"
                title={`Photo by ${currentPhoto.authorName}`}
              >
                Photo: {currentPhoto.authorName}
              </a>
            ) : (
              <span className="truncate opacity-95">Photo: {currentPhoto.authorName}</span>
            )
          ) : (
            <span className="truncate opacity-95">Google Maps Listing</span>
          )}
        </div>

        <a
          href={listingHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 shrink-0 opacity-95 hover:underline"
          title="Open photo listing on Google Maps"
        >
          <span>Maps</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
