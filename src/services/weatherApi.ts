import type { GeoLocation, Units, WeatherData } from '../types/weather';

interface GeocodingResponse {
  results?: GeoLocation[];
}

interface ForecastResponse {
  current: {
    time: string;
    temperature_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
}

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

async function fetchCityCoordinates(city: string, signal?: AbortSignal): Promise<GeoLocation> {
  const geoParams = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${geoParams.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to search for the city');
  }

  const data = (await response.json()) as GeocodingResponse;

  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${city}" not found`);
  }

  return data.results[0];
}

export async function fetchWeatherByCity(
  city: string,
  units: Units,
  signal?: AbortSignal,
): Promise<WeatherData> {
  const trimmedCity = city.trim();

  if (!trimmedCity) {
    throw new Error('Please enter a city name');
  }

  const location = await fetchCityCoordinates(trimmedCity, signal);

  const weatherParams = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,wind_speed_10m,weather_code',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
    wind_speed_unit: units === 'metric' ? 'kmh' : 'mph',
  });

  const response = await fetch(`${FORECAST_URL}?${weatherParams.toString()}`, { signal });

  if (!response.ok) {
    throw new Error('Failed to load weather data');
  }

  const weatherData = (await response.json()) as ForecastResponse;

  return {
    id: location.id,
    city: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    temperature: weatherData.current.temperature_2m,
    windSpeed: weatherData.current.wind_speed_10m,
    weatherCode: weatherData.current.weather_code,
    updatedAt: weatherData.current.time,
  };
}
