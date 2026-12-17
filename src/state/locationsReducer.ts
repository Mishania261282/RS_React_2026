import type { WeatherData } from '../types/weather';

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  data: WeatherData;
  status: RequestStatus;
  error: string | null;
}

export interface LocationsState {
  currentWeather: WeatherData | null;
  searchStatus: RequestStatus;
  searchError: string | null;
  savedLocations: SavedLocation[];
}

export type LocationsAction =
  | { type: 'SEARCH_START' }
  | { type: 'SEARCH_SUCCESS'; payload: WeatherData }
  | { type: 'SEARCH_ERROR'; payload: string }
  | { type: 'ADD_LOCATION'; payload: WeatherData }
  | { type: 'REMOVE_LOCATION'; payload: number }
  | { type: 'REFETCH_START'; payload: number }
  | { type: 'REFETCH_SUCCESS'; payload: WeatherData }
  | { type: 'REFETCH_ERROR'; payload: { id: number; error: string } };

export const initialLocationsState: LocationsState = {
  currentWeather: null,
  searchStatus: 'idle',
  searchError: null,
  savedLocations: [],
};

function updateLocationById(
  locations: SavedLocation[],
  id: number,
  updater: (item: SavedLocation) => SavedLocation,
): SavedLocation[] {
  return locations.map((item) => (item.data.id === id ? updater(item) : item));
}

function addLocation(locations: SavedLocation[], weather: WeatherData): SavedLocation[] {
  const exists = locations.some((item) => item.data.id === weather.id);
  if (exists) {
    return locations;
  }
  return [...locations, { data: weather, status: 'success', error: null }];
}

function handleRefetchAction(locations: SavedLocation[], action: LocationsAction): SavedLocation[] {
  switch (action.type) {
    case 'REFETCH_START':
      return updateLocationById(locations, action.payload, (item) => ({
        ...item,
        status: 'loading',
        error: null,
      }));
    case 'REFETCH_SUCCESS':
      return updateLocationById(locations, action.payload.id, () => ({
        data: action.payload,
        status: 'success',
        error: null,
      }));
    case 'REFETCH_ERROR':
      return updateLocationById(locations, action.payload.id, (item) => ({
        ...item,
        status: 'error',
        error: action.payload.error,
      }));
    default:
      return locations;
  }
}

export function locationsReducer(state: LocationsState, action: LocationsAction): LocationsState {
  switch (action.type) {
    case 'SEARCH_START':
      return { ...state, searchStatus: 'loading', searchError: null };
    case 'SEARCH_SUCCESS':
      return {
        ...state,
        searchStatus: 'success',
        searchError: null,
        currentWeather: action.payload,
      };
    case 'SEARCH_ERROR':
      return { ...state, searchStatus: 'error', searchError: action.payload };
    case 'ADD_LOCATION':
      return {
        ...state,
        savedLocations: addLocation(state.savedLocations, action.payload),
      };
    case 'REMOVE_LOCATION':
      return {
        ...state,
        savedLocations: state.savedLocations.filter((item) => item.data.id !== action.payload),
      };
    default:
      return {
        ...state,
        savedLocations: handleRefetchAction(state.savedLocations, action),
      };
  }
}
