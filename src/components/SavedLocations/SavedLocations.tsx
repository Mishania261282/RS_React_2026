import type { SavedLocation } from '../../state/locationsReducer';
import type { Units } from '../../types/weather';
import { WeatherCard } from '../WeatherCard/WeatherCard';
import styles from './SavedLocations.module.css';

interface SavedLocationsProps {
  locations: SavedLocation[];
  units: Units;
  onRefresh: (id: number, city: string) => void;
  onRemove: (id: number) => void;
}

export function SavedLocations({ locations, units, onRefresh, onRemove }: SavedLocationsProps) {
  return (
    <section className={styles.section} aria-labelledby="saved-locations-title">
      <h2 id="saved-locations-title" className={styles.heading}>
        Saved Locations ({locations.length})
      </h2>

      {locations.length === 0 ? (
        <p className={styles.empty}>
          No saved cities yet. Search for a city above and click &ldquo;Save location&rdquo;.
        </p>
      ) : (
        <div className={styles.grid}>
          {locations.map((item) => (
            <WeatherCard
              key={item.data.id}
              weather={item.data}
              units={units}
              isRefreshing={item.status === 'loading'}
              error={item.error}
              onRefresh={() => onRefresh(item.data.id, item.data.city)}
              onRemove={() => onRemove(item.data.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
