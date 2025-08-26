'use client';

import { useState } from 'react';
import { WeatherData, ForecastData } from '../types/weather';
import { fetchWeatherData } from '../utils/weatherUtils';

export const useWeather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchWeather = async (cityName: string) => {
    setLoading(true);
    setError('');
    
    try {
      const { weather: weatherData, forecast: forecastData } = await fetchWeatherData(cityName);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      searchWeather(city.trim());
    }
  };

  return {
    city,
    setCity,
    weather,
    forecast,
    loading,
    error,
    handleSearch
  };
};

