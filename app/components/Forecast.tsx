import { Calendar } from 'lucide-react';
import { ForecastData } from '../types/weather';
import { getDailyForecast } from '../utils/weatherUtils';
import ForecastCard from './ForecastCard';

interface ForecastProps {
  forecast: ForecastData;
}

export default function Forecast({ forecast }: ForecastProps) {
  const dailyForecast = getDailyForecast(forecast);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
      <div className="flex items-center mb-6">
        <Calendar className="w-6 h-6 text-blue-500 mr-2" />
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          5-Day Forecast
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {dailyForecast.map((day, index) => (
          <ForecastCard key={index} day={day} />
        ))}
      </div>
    </div>
  );
}

