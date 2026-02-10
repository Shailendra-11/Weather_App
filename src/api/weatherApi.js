import axios from 'axios';

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY ;
const BASE_URL = 'https://api.weatherapi.com/v1';

console.log("api" , API_KEY)

export const fetchCurrentWeather = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}/current.json`, {
      params: {
        key: API_KEY,
        q: city,
        aqi: 'no',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error?.message || 'Failed to fetch current weather'
    );
  }
};

export const fetchForecast = async (city, days = 3) => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast.json`, {
      params: {
        key: API_KEY,
        q: city,
        days: days,
        aqi: 'no',
        alerts: 'no',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error?.message || 'Failed to fetch forecast'
    );
  }
};

export const searchCities = async (query) => {
  try {
    if (!query || query.length < 2) {
      return [];
    }
    const response = await axios.get(`${BASE_URL}/search.json`, {
      params: {
        key: API_KEY,
        q: query,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error?.message || 'Failed to search cities'
    );
  }
};
