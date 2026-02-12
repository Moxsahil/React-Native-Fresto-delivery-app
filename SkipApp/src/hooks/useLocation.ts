import { useState, useCallback } from 'react';
import * as Location from 'expo-location';
import { Address } from '../types';
import { useStore } from '../store/useStore';

interface UseLocationReturn {
  detectLocation: () => Promise<Address | null>;
  isDetecting: boolean;
  error: string | null;
}

export function useLocation(): UseLocationReturn {
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setLocationStatus = useStore((s) => s.setLocationStatus);

  const detectLocation = useCallback(async (): Promise<Address | null> => {
    setIsDetecting(true);
    setError(null);
    setLocationStatus('loading');

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationStatus('denied');
        setError('Location permission denied. Please enable it in Settings.');
        setIsDetecting(false);
        return null;
      }
      setLocationStatus('granted');

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const [geocoded] = await Location.reverseGeocodeAsync({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });

      if (!geocoded) {
        setError('Could not determine address from location.');
        setLocationStatus('error');
        setIsDetecting(false);
        return null;
      }

      const address: Address = {
        id: `loc-${Date.now()}`,
        street:
          [geocoded.streetNumber, geocoded.street].filter(Boolean).join(' ') ||
          'Current Location',
        city: geocoded.city || geocoded.subregion || '',
        province: geocoded.region || '',
        postalCode: geocoded.postalCode || '',
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        label: 'Current Location',
      };

      setIsDetecting(false);
      return address;
    } catch (err) {
      setLocationStatus('error');
      setError('Failed to detect location. Please try again.');
      setIsDetecting(false);
      return null;
    }
  }, [setLocationStatus]);

  return { detectLocation, isDetecting, error };
}
