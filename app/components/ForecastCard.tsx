import Image from 'next/image';
import { getWeatherIcon, formatDate } from '../utils/weatherUtils';

interface ForecastCardProps {
  day: {
    dt: number;
    main: {
      temp: number;
      humidity: number;
    };
    weather: Array<{
      main: string;
      description: string;
      icon: string;
    }>;
    wind: {
      speed: number;
    };
  };
}

export default function ForecastCard({ day }: ForecastCardProps) {
  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
      <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
        {formatDate(day.dt)}
      </div>
      <Image
        src={getWeatherIcon(day.weather[0].icon)}
        alt={day.weather[0].description}
        width={64}
        height={64}
        className="w-16 h-16 mx-auto mb-2"
      />
      <div className="text-lg font-bold text-gray-800 dark:text-white mb-1">
        {Math.round(day.main.temp)}°C
      </div>
      <div className="text-xs text-gray-600 dark:text-gray-300 capitalize">
        {day.weather[0].description}
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        {day.main.humidity}% • {day.wind.speed} m/s
      </div>
    </div>
  );
}

