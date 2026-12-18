/// <reference types="google.maps" />
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';

export interface PlacePhotoItem {
  url: string;
  authorName: string | null;
  authorUri: string | null;
  googleMapsUri: string | null;
}

export interface UseHotelPlacePhotosResult {
  photos: PlacePhotoItem[];
  placeMapsUri: string | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

// Exact Place ID resolved from https://maps.app.goo.gl/9JLUjZAo2Sm2vCAh9 (Hotel Sahyadri, Ghodegaon)
const HOTEL_SAHYADRI_PLACE_ID = 'ChIJEznCkfFH3TsRhmf2n1EM7N0';
const SEARCH_KEY = `place-photos-${HOTEL_SAHYADRI_PLACE_ID}`;

function isQuotaError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err);
  return (
    message.includes('429') ||
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('OVER_QUERY_LIMIT') ||
    message.includes('QuotaExceededError')
  );
}

export function useHotelPlacePhotos(enabled: boolean): UseHotelPlacePhotosResult {
  const placesLib = useMapsLibrary('places');
  const [photos, setPhotos] = useState<PlacePhotoItem[]>([]);
  const [placeMapsUri, setPlaceMapsUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<string | null>(null);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<{ photos: PlacePhotoItem[]; mapsUri: string | null }>;
  } | null>(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  const retry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    inFlightRef.current = null;
    setRetryTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }
    if (!placesLib) {
      return;
    }
    if (lastFetchedKeyRef.current === SEARCH_KEY) {
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    const runFetch = async () => {
      if (inFlightRef.current && inFlightRef.current.key === SEARCH_KEY) {
        return inFlightRef.current.promise;
      }

      const promise = (async () => {
        const place = new placesLib.Place({ id: HOTEL_SAHYADRI_PLACE_ID });
        await place.fetchFields({
          fields: ['displayName', 'photos', 'googleMapsURI'],
        });

        if (!place.photos || place.photos.length === 0) {
          return {
            photos: [] as PlacePhotoItem[],
            mapsUri: place.googleMapsURI ?? null,
          };
        }

        const mappedPhotos: PlacePhotoItem[] = place.photos
          .slice(0, 10)
          .map((photo: google.maps.places.Photo) => {
            const primaryAttr = photo.authorAttributions?.[0];
            return {
              url: photo.getURI({ maxWidth: 900 }),
              authorName: primaryAttr?.displayName ?? null,
              authorUri: primaryAttr?.uri ?? null,
              googleMapsUri: photo.googleMapsURI ?? place.googleMapsURI ?? null,
            };
          });

        return {
          photos: mappedPhotos,
          mapsUri: place.googleMapsURI ?? null,
        };
      })();

      inFlightRef.current = { key: SEARCH_KEY, promise };
      return promise;
    };

    runFetch()
      .then((result) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = SEARCH_KEY;
        setPhotos(result.photos);
        setPlaceMapsUri(result.mapsUri);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = SEARCH_KEY;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Google Maps Places API did not return photos for this listing.');
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, placesLib, retryTrigger]);

  return {
    photos,
    placeMapsUri,
    isLoading,
    error,
    retry,
  };
}
