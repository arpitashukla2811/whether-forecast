import { Sunrise, Sunset } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { formatTime } from '../utils/weatherUtils';

interface SunriseSunsetProps {
  weather: WeatherData;
}

export default function SunriseSunset({ weather }: SunriseSunsetProps) {
  return (
    <div className="grid grid-cols-2 gap-6 mt-6">
      <div className="flex items-center space-x-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
        <Sunrise className="w-6 h-6 text-yellow-500" />
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Sunrise</div>
          <div className="font-semibold text-gray-800 dark:text-white">
            {formatTime(weather.sys.sunrise)}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
        <Sunset className="w-6 h-6 text-orange-500" />
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Sunset</div>
          <div className="font-semibold text-gray-800 dark:text-white">
            {formatTime(weather.sys.sunset)}
          </div>
        </div>
      </div>
    </div>
  );
}

