import { Thermometer, Droplets, Wind, Eye } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherDetailsProps {
  weather: WeatherData;
}

export default function WeatherDetails({ weather }: WeatherDetailsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <Thermometer className="w-6 h-6 text-red-500" />
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Feels Like</div>
          <div className="font-semibold text-gray-800 dark:text-white">
            {Math.round(weather.main.feels_like)}°C
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <Droplets className="w-6 h-6 text-blue-500" />
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Humidity</div>
          <div className="font-semibold text-gray-800 dark:text-white">
            {weather.main.humidity}%
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <Wind className="w-6 h-6 text-green-500" />
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Wind Speed</div>
          <div className="font-semibold text-gray-800 dark:text-white">
            {weather.wind.speed} m/s
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <Eye className="w-6 h-6 text-purple-500" />
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Visibility</div>
          <div className="font-semibold text-gray-800 dark:text-white">
            {(weather.visibility / 1000).toFixed(1)} km
          </div>
        </div>
      </div>
    </div>
  );
}
