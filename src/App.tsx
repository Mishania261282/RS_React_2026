import { useState } from 'react';
import styles from './App.module.css';
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { SavedLocations } from './components/SavedLocations/SavedLocations';
import { SearchBar } from './components/SearchBar/SearchBar';
import { WeatherCard } from './components/WeatherCard/WeatherCard';
import { useWeatherDashboard } from './hooks/useWeatherDashboard';

function CrashTrigger() {
  const [shouldCrash, setShouldCrash] = useState(false);
  if (shouldCrash) throw new Error('Simulated render crash for ErrorBoundary');
  return (
    <button type="button" className={styles.crashButton} onClick={() => setShouldCrash(true)}>
      Test Error Boundary
    </button>
  );
}

export function App() {
  const { units, setUnits, state, dispatch, setSearchCity, handleRefresh } = useWeatherDashboard();

  const isCurrentSaved = Boolean(
    state.currentWeather &&
    state.savedLocations.some((i) => i.data.id === state.currentWeather?.id),
  );

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Weather Dashboard</h1>
        <ErrorBoundary>
          <CrashTrigger />
        </ErrorBoundary>
      </header>
      <SearchBar
        units={units}
        isLoading={state.searchStatus === 'loading'}
        onSearch={setSearchCity}
        onUnitsChange={setUnits}
      />
      {state.searchStatus === 'loading' && <p className={styles.status}>Loading weather data...</p>}
      {state.searchStatus === 'error' && state.searchError && (
        <p className={styles.errorBanner} role="alert">
          {state.searchError}
        </p>
      )}
      {state.searchStatus === 'success' && state.currentWeather && (
        <ErrorBoundary>
          <WeatherCard
            weather={state.currentWeather}
            units={units}
            isSaved={isCurrentSaved}
            onSave={() =>
              state.currentWeather &&
              dispatch({ type: 'ADD_LOCATION', payload: state.currentWeather })
            }
          />
        </ErrorBoundary>
      )}
      <SavedLocations
        locations={state.savedLocations}
        units={units}
        onRefresh={handleRefresh}
        onRemove={(id) => dispatch({ type: 'REMOVE_LOCATION', payload: id })}
      />
    </main>
  );
}

export default App;
