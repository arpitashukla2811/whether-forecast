# Weather Forecast App

A modern, responsive weather forecast application built with Next.js 15, TypeScript, and Tailwind CSS. Get accurate weather information and 5-day forecasts for any city worldwide.

## 🌟 Features

- **Current Weather Display**: Real-time temperature, humidity, wind speed, and visibility
- **5-Day Forecast**: Extended weather predictions with daily breakdowns
- **Modern UI**: Beautiful, responsive design with dark mode support
- **Search Functionality**: Search for any city by name
- **Weather Icons**: Visual weather representation using OpenWeatherMap icons
- **Sunrise/Sunset Times**: Daily sunrise and sunset information
- **Error Handling**: User-friendly error messages for invalid searches
- **Loading States**: Smooth loading indicators during API calls

## 🏗️ Project Structure

```
weather-next-app/
├── app/
│   ├── components/           # Reusable UI components
│   │   ├── Header.tsx       # App header with title
│   │   ├── SearchForm.tsx   # City search input
│   │   ├── ErrorMessage.tsx # Error display component
│   │   ├── CurrentWeather.tsx # Main weather display
│   │   ├── WeatherDetails.tsx # Weather metrics grid
│   │   ├── SunriseSunset.tsx # Sunrise/sunset times
│   │   ├── Forecast.tsx     # 5-day forecast container
│   │   ├── ForecastCard.tsx # Individual forecast day
│   │   └── WelcomeMessage.tsx # Initial welcome screen
│   ├── hooks/               # Custom React hooks
│   │   └── useWeather.ts    # Weather data management
│   ├── types/               # TypeScript type definitions
│   │   └── weather.ts       # Weather data interfaces
│   ├── utils/               # Utility functions
│   │   └── weatherUtils.ts  # API calls and data formatting
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Main app page
│   └── globals.css          # Global styles
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-next-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **OpenWeatherMap API**: Weather data provider

## 📱 Component Architecture

### Core Components

1. **Header** (`Header.tsx`)
   - Displays app title and description
   - Simple, centered layout

2. **SearchForm** (`SearchForm.tsx`)
   - City input field with search button
   - Loading state handling
   - Form validation

3. **CurrentWeather** (`CurrentWeather.tsx`)
   - Main weather information display
   - Composes WeatherDetails and SunriseSunset
   - Large weather icon and temperature

4. **WeatherDetails** (`WeatherDetails.tsx`)
   - Grid layout for weather metrics
   - Feels like, humidity, wind speed, visibility
   - Icon-based design

5. **Forecast** (`Forecast.tsx`)
   - 5-day weather forecast container
   - Maps through ForecastCard components
   - Responsive grid layout

### Utility Components

- **ErrorMessage**: Displays user-friendly error messages
- **WelcomeMessage**: Initial app state with search prompt
- **ForecastCard**: Individual day forecast display
- **SunriseSunset**: Sunrise and sunset time display

### Custom Hook

- **useWeather**: Manages all weather-related state and API calls

## 🔧 API Integration

The app uses the OpenWeatherMap API with two endpoints:

1. **Current Weather**: `/weather` - Real-time weather data
2. **5-Day Forecast**: `/forecast` - Extended weather predictions

### API Key Configuration

The API key is configured in `app/utils/weatherUtils.ts`:

```typescript
const API_KEY = 'b069a24062779b2ce2d1847151f4cacb';
```

## 🎨 Styling

- **Tailwind CSS**: Utility-first styling approach
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode**: Built-in dark mode support
- **Modern UI**: Clean, card-based design with shadows and rounded corners

## 📊 Data Flow

1. User enters city name in SearchForm
2. useWeather hook handles form submission
3. API calls made through weatherUtils
4. Weather data stored in component state
5. Components re-render with new data
6. Error handling for failed requests

## 🔍 Error Handling

- Invalid city names
- Network connectivity issues
- API rate limiting
- User-friendly error messages

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Environment Variables

For production, consider moving the API key to environment variables:

```env
NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for weather data
- [Lucide](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Next.js](https://nextjs.org/) for the framework
