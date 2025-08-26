import { WeatherData, ForecastData } from '../types/weather';

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY || 'b069a24062779b2ce2d1847151f4cacb';

export const getWeatherIcon = (iconCode: string): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const formatTime = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

export const formatDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
};

export const getDailyForecast = (forecast: ForecastData | null) => {
  if (!forecast) return [];
  
  const dailyData = forecast.list.filter((item, index) => index % 8 === 0);
  return dailyData.slice(0, 5);
};

export const fetchWeatherData = async (cityName: string): Promise<{
  weather: WeatherData;
  forecast: ForecastData | null;
}> => {
  // Fetch current weather
  const weatherResponse = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
  );
  
  if (!weatherResponse.ok) {
    throw new Error('City not found');
  }
  
  const weatherData = await weatherResponse.json();

  // Fetch 5-day forecast
  const forecastResponse = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
  );
  
  let forecastData = null;
  if (forecastResponse.ok) {
    forecastData = await forecastResponse.json();
  }

  return {
    weather: weatherData,
    forecast: forecastData
  };
};
