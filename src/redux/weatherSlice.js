import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fetchCurrentWeather as fetchCurrentWeatherApi,
  fetchForecast as fetchForecastApi,
  searchCities as searchCitiesApi,
} from '../api/weatherApi';

const CACHE_KEY = '@weather_cache';

export const getCurrentWeather = createAsyncThunk(
  'weather/getCurrentWeather',
  async (city, { rejectWithValue }) => {
    try {
      const data = await fetchCurrentWeatherApi(city);
      await AsyncStorage.setItem(
        `${CACHE_KEY}_current_${city}`,
        JSON.stringify({ data, timestamp: Date.now() })
      );
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getForecast = createAsyncThunk(
  'weather/getForecast',
  async ({ city, days = 3 }, { rejectWithValue }) => {
    try {
      const data = await fetchForecastApi(city, days);
      await AsyncStorage.setItem(
        `${CACHE_KEY}_forecast_${city}`,
        JSON.stringify({ data, timestamp: Date.now() })
      );
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const searchCities = createAsyncThunk(
  'weather/searchCities',
  async (query, { rejectWithValue }) => {
    try {
      const data = await searchCitiesApi(query);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loadCachedWeather = createAsyncThunk(
  'weather/loadCachedWeather',
  async (city, { rejectWithValue }) => {
    try {
      const cachedCurrent = await AsyncStorage.getItem(
        `${CACHE_KEY}_current_${city}`
      );
      const cachedForecast = await AsyncStorage.getItem(
        `${CACHE_KEY}_forecast_${city}`
      );

      if (cachedCurrent && cachedForecast) {
        const current = JSON.parse(cachedCurrent);
        const forecast = JSON.parse(cachedForecast);

        const oneDayInMs = 24 * 60 * 60 * 1000;
        const isFresh =
          Date.now() - current.timestamp < oneDayInMs &&
          Date.now() - forecast.timestamp < oneDayInMs;

        if (isFresh) {
          return {
            current: current.data,
            forecast: forecast.data,
          };
        }
      }
      return null;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    currentWeather: null,
    forecast: null,
    searchResults: [],
    loading: false,
    error: null,
    selectedCity: null,
    forecastDays: 3,
  },
  reducers: {
    setSelectedCity: (state, action) => {
      state.selectedCity = action.payload;
    },
    setForecastDays: (state, action) => {
      state.forecastDays = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCurrentWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.currentWeather = action.payload;
        state.selectedCity = action.payload.location.name;
      })
      .addCase(getCurrentWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getForecast.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getForecast.fulfilled, (state, action) => {
        state.loading = false;
        state.forecast = action.payload;
      })
      .addCase(getForecast.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(searchCities.pending, (state) => {
        state.error = null;
      })
      .addCase(searchCities.fulfilled, (state, action) => {
        state.searchResults = action.payload;
      })
      .addCase(searchCities.rejected, (state, action) => {
        state.error = action.payload;
        state.searchResults = [];
      })
      .addCase(loadCachedWeather.fulfilled, (state, action) => {
        if (action.payload) {
          state.currentWeather = action.payload.current;
          state.forecast = action.payload.forecast;
          state.selectedCity = action.payload.current.location.name;
        }
      });
  },
});

export const {
  setSelectedCity,
  setForecastDays,
  clearError,
  clearSearchResults,
} = weatherSlice.actions;

export default weatherSlice.reducer;
