import type { Units, WeatherData } from '../../types/weather';
import { getWeatherDescription } from '../../utils/weatherCodes';
import styles from './WeatherCard.module.css';

interface CardActionsProps {
  isRefreshing: boolean;
  isSaved: boolean;
  onSave?: () => void;
  onRefresh?: () => void;
  onRemove?: () => void;
}

interface WeatherCardProps {
  weather: WeatherData;
  units: Units;
  isRefreshing?: boolean;
  error?: string | null;
  onSave?: () => void;
  isSaved?: boolean;
  onRefresh?: () => void;
  onRemove?: () => void;
}

function CardActions({ isRefreshing, isSaved, onSave, onRefresh, onRemove }: CardActionsProps) {
  return (
    <div className={styles.actions}>
      {onSave && (
        <button type="button" className={styles.actionButton} onClick={onSave} disabled={isSaved}>
          {isSaved ? 'Saved' : 'Save location'}
        </button>
      )}
      {onRefresh && (
        <button
          type="button"
          className={styles.actionButton}
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      )}
      {onRemove && (
        <button
          type="button"
          className={`${styles.actionButton} ${styles.removeButton}`}
          onClick={onRemove}
        >
          Remove
        </button>
      )}
    </div>
  );
}

export function WeatherCard({
  weather,
  units,
  isRefreshing = false,
  error = null,
  onSave,
  isSaved = false,
  onRefresh,
  onRemove,
}: WeatherCardProps) {
  const { label, icon } = getWeatherDescription(weather.weatherCode);
  const tempUnit = units === 'metric' ? '°C' : '°F';
  const windUnit = units === 'metric' ? 'km/h' : 'mph';

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          {weather.city}, {weather.country}
        </h3>
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      </div>

      <p className={styles.temp}>
        {Math.round(weather.temperature)}
        {tempUnit}
      </p>
      <p className={styles.details}>{label}</p>
      <p className={styles.details}>
        Wind: {weather.windSpeed} {windUnit}
      </p>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <CardActions
        isRefreshing={isRefreshing}
        isSaved={isSaved}
        onSave={onSave}
        onRefresh={onRefresh}
        onRemove={onRemove}
      />
    </article>
  );
}
