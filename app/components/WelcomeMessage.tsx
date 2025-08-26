import { Search } from 'lucide-react';

export default function WelcomeMessage() {
  return (
    <div className="max-w-md mx-auto text-center">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Search className="w-12 h-12 text-blue-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          Search for a City
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Enter a city name above to get current weather and 5-day forecast
        </p>
      </div>
    </div>
  );
}

