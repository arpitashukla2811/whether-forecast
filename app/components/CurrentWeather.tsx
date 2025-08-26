import { MapPin } from 'lucide-react';
import Image from 'next/image';
import { WeatherData } from '../types/weather';
import { getWeatherIcon } from '../utils/weatherUtils';
import WeatherDetails from './WeatherDetails';
import SunriseSunset from './SunriseSunset';

interface CurrentWeatherProps {
  weather: WeatherData;
}

export default function CurrentWeather({ weather }: CurrentWeatherProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <MapPin className="w-6 h-6 text-blue-500 mr-2" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {weather.name}
          </h2>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold text-gray-800 dark:text-white">
            {Math.round(weather.main.temp)}°C
          </div>
          <div className="text-gray-600 dark:text-gray-300 capitalize">
            {weather.weather[0].description}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center mb-8">
        <Image
          src={getWeatherIcon(weather.weather[0].icon)}
          alt={weather.weather[0].description}
          width={128}
          height={128}
          className="w-32 h-32"
        />
      </div>

      <WeatherDetails weather={weather} />
      <SunriseSunset weather={weather} />
    </div>
  );
}

