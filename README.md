# Weather Forecast App

A beautiful, feature-rich weather forecast application built with React Native Expo and JavaScript.

## Features

- Search cities with autocomplete suggestions
- View current weather conditions with animations
- Browse 3-day to 10-day weather forecasts
- Detailed forecast information including:
  - Temperature (max/min/average)
  - Humidity
  - Wind speed
  - Visibility
  - Chance of rain
  - UV index
  - Sunrise/sunset times
  - Moon phase
- Offline support with AsyncStorage caching
- Clean, modern UI with smooth animations
- Error handling for invalid cities and network issues

## Tech Stack

- **React Native** with Expo SDK
- **Redux Toolkit** for state management with Redux Thunk
- **React Navigation** (Stack Navigator)
- **AsyncStorage** for offline caching
- **Axios** for API requests
- **WeatherAPI.com** for weather data
- **Lucide React Native** for icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- WeatherAPI.com API key

### Installation

1. Clone or download this project

2. Install dependencies:
```bash
npm install
```

3. Get your free API key from [WeatherAPI.com](https://www.weatherapi.com/):
   - Sign up for a free account
   - Get your API key from the dashboard

4. Update the API key in `src/api/weatherApi.js`:
```javascript
const API_KEY = 'YOUR_WEATHERAPI_KEY'; // Replace with your actual API key
```

5. Start the development server:
```bash
npm run dev
```

6. Use the Expo Go app on your phone to scan the QR code, or press:
   - `w` to open in web browser
   - `a` to open Android emulator
   - `i` to open iOS simulator

## Project Structure

```
WeatherApp/
├── App.js                      # Main app component with Redux Provider
├── index.js                    # App entry point
├── src/
│   ├── api/
│   │   └── weatherApi.js      # WeatherAPI service layer
│   ├── redux/
│   │   ├── store.js           # Redux store configuration
│   │   └── weatherSlice.js    # Weather slice with async thunks
│   ├── navigation/
│   │   └── AppNavigator.js    # Stack navigation setup
│   ├── screens/
│   │   ├── HomeScreen.js      # Main screen with search and forecast
│   │   └── ForecastDetailScreen.js # Detailed forecast view
│   └── components/
│       ├── SearchBar.js       # Search with autocomplete
│       ├── WeatherCard.js     # Current weather display
│       ├── ForecastList.js    # Forecast list with "show more" button
│       └── ForecastItem.js    # Individual forecast item
```

## Usage

1. **Search for a city**: Type in the search bar at the top. As you type, you'll see city suggestions appear.

2. **View current weather**: After selecting a city, the current weather conditions will be displayed with a smooth animation.

3. **Browse forecast**: Scroll down to see the 3-day forecast. Tap "Show more days" to extend to 10 days.

4. **View details**: Tap any forecast day to see detailed information including humidity, wind speed, UV index, and more.

5. **Offline mode**: The app caches the last viewed weather data, so you can still view it when offline.

## API Limits

The free tier of WeatherAPI.com includes:
- 1,000,000 calls per month
- Up to 14 days forecast
- No credit card required

## Customization

### Change default city
In `src/screens/HomeScreen.js`, update the default city:
```javascript
dispatch(loadCachedWeather('YourCityName'));
```

### Change color scheme
Update the gradient colors in `src/components/WeatherCard.js`:
```javascript
backgroundColor: '#667eea', // Change to your preferred color
```

## Troubleshooting

### API Key Issues
- Make sure you've replaced `YOUR_WEATHERAPI_KEY` with your actual API key
- Verify your API key is active at [WeatherAPI.com dashboard](https://www.weatherapi.com/my/)

### City Not Found
- Try typing the full city name
- Include the country name for better results (e.g., "Paris, France")

### Network Errors
- Check your internet connection
- Verify the API endpoint is accessible
- Check if you've exceeded your API rate limit

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Weather data provided by [WeatherAPI.com](https://www.weatherapi.com/)
- Icons from [Lucide React Native](https://lucide.dev/)
