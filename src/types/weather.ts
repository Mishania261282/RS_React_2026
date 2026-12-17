type Units = 'metric' | 'imperial';

interface GeoLocation {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface WeatherData {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  temperature: number;
  windSpeed: number;
  weatherCode: number;
  updatedAt: string;
}

export type { GeoLocation, WeatherData, Units };
