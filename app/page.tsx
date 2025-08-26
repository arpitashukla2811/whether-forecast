'use client';

import { useWeather } from './hooks/useWeather';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import ErrorMessage from './components/ErrorMessage';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import WelcomeMessage from './components/WelcomeMessage';
import LoadingSpinner from './components/LoadingSpinner';

export default function WeatherApp() {
  const { city, setCity, weather, forecast, loading, error, handleSearch } = useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Header />
        
        <SearchForm 
          city={city}
          setCity={setCity}
          onSearch={handleSearch}
          loading={loading}
        />

        {error && <ErrorMessage message={error} />}

        {loading && <LoadingSpinner />}

        {weather && !loading && (
          <div className="max-w-4xl mx-auto">
            <CurrentWeather weather={weather} />
            {forecast && <Forecast forecast={forecast} />}
          </div>
        )}

        {!weather && !loading && !error && <WelcomeMessage />}
      </div>
    </div>
  );
}
