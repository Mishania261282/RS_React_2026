import { describe, expect, it } from 'vitest';
import type { WeatherData } from '../types/weather';
import { initialLocationsState, locationsReducer } from './locationsReducer';

const mockWeather: WeatherData = {
  id: 625144,
  city: 'Minsk',
  country: 'Belarus',
  latitude: 53.9,
  longitude: 27.56,
  temperature: -2,
  windSpeed: 12,
  weatherCode: 3,
  updatedAt: '2026-12-17T12:00',
};

describe('locationsReducer', () => {
  it('sets loading status on SEARCH_START', () => {
    const state = locationsReducer(initialLocationsState, {
      type: 'SEARCH_START',
    });
    expect(state.searchStatus).toBe('loading');
    expect(state.searchError).toBeNull();
  });

  it('stores weather data on SEARCH_SUCCESS', () => {
    const state = locationsReducer(initialLocationsState, {
      type: 'SEARCH_SUCCESS',
      payload: mockWeather,
    });
    expect(state.searchStatus).toBe('success');
    expect(state.currentWeather).toEqual(mockWeather);
  });

  it('adds unique location and removes it by id', () => {
    const withCity = locationsReducer(initialLocationsState, {
      type: 'ADD_LOCATION',
      payload: mockWeather,
    });
    const duplicate = locationsReducer(withCity, {
      type: 'ADD_LOCATION',
      payload: mockWeather,
    });
    expect(duplicate.savedLocations).toHaveLength(1);

    const afterRemove = locationsReducer(duplicate, {
      type: 'REMOVE_LOCATION',
      payload: mockWeather.id,
    });
    expect(afterRemove.savedLocations).toHaveLength(0);
  });
});
