import { useEffect, useReducer, useState } from 'react';
import { fetchWeatherByCity } from '../services/weatherApi';
import {
  initialLocationsState,
  locationsReducer,
  type SavedLocation,
} from '../state/locationsReducer';
import type { Units } from '../types/weather';
import { useLocalStorage } from './useLocalStorage';

export function useWeatherDashboard() {
  const [units, setUnits] = useLocalStorage<Units>('weather_units', 'metric');
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'weather_saved_locations',
    [],
  );
  const [searchCity, setSearchCity] = useState('');

  const [state, dispatch] = useReducer(locationsReducer, {
    ...initialLocationsState,
    savedLocations: storedLocations,
  });

  useEffect(() => {
    setStoredLocations(state.savedLocations);
  }, [state.savedLocations, setStoredLocations]);

  useEffect(() => {
    if (!searchCity) return;
    const controller = new AbortController();
    dispatch({ type: 'SEARCH_START' });

    fetchWeatherByCity(searchCity, units, controller.signal)
      .then((data) => dispatch({ type: 'SEARCH_SUCCESS', payload: data }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        const msg = error instanceof Error ? error.message : 'Unexpected error';
        dispatch({ type: 'SEARCH_ERROR', payload: msg });
      });

    return () => controller.abort();
  }, [searchCity, units]);

  const handleRefresh = async (id: number, city: string) => {
    dispatch({ type: 'REFETCH_START', payload: id });
    try {
      const updated = await fetchWeatherByCity(city, units);
      dispatch({ type: 'REFETCH_SUCCESS', payload: updated });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'Failed to refresh';
      dispatch({ type: 'REFETCH_ERROR', payload: { id, error: msg } });
    }
  };

  return { units, setUnits, state, dispatch, setSearchCity, handleRefresh };
}
