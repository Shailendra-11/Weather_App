import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react-native';
import ForecastItem from './ForecastItem';
import { getForecast, setForecastDays } from '../redux/weatherSlice';

export default function ForecastList({ navigation }) {
  const dispatch = useDispatch();
  const { forecast, forecastDays, selectedCity } = useSelector(
    (state) => state.weather
  );

  const handleShowMore = () => {
    const newDays = Math.min(forecastDays + 3, 10);
    dispatch(setForecastDays(newDays));
    if (selectedCity) {
      dispatch(getForecast({ city: selectedCity, days: newDays }));
    }
  };

  const handleItemPress = (day) => {
    navigation.navigate('ForecastDetail', { day });
  };

  if (!forecast || !forecast.forecast) {
    return null;
  }

  const canShowMore = forecastDays < 10;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Forecast</Text>
        <Text style={styles.subtitle}>{forecastDays}-day forecast</Text>
      </View>

      <FlatList
        data={forecast.forecast.forecastday}
        renderItem={({ item }) => (
          <ForecastItem day={item} onPress={() => handleItemPress(item)} />
        )}
        keyExtractor={(item) => item.date}
        scrollEnabled={false}
      />

      {canShowMore && (
        <TouchableOpacity style={styles.showMoreButton} onPress={handleShowMore}>
          <Plus size={20} color="#667eea" style={styles.buttonIcon} />
          <Text style={styles.showMoreText}>Show more days</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
  },
  showMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f4ff',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  buttonIcon: {
    marginRight: 8,
  },
  showMoreText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#667eea',
  },
});
