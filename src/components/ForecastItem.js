import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { ChevronRight } from 'lucide-react-native';

export default function ForecastItem({ day, onPress }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.dateContainer}>
        <Text style={styles.date}>{formatDate(day.date)}</Text>
      </View>

      <View style={styles.weatherContainer}>
        <Image
          source={{ uri: `https:${day.day.condition.icon}` }}
          style={styles.icon}
        />
        <View style={styles.infoContainer}>
          <Text style={styles.condition}>{day.day.condition.text}</Text>
          <View style={styles.tempContainer}>
            <Text style={styles.maxTemp}>{Math.round(day.day.maxtemp_c)}°</Text>
            <Text style={styles.separator}>/</Text>
            <Text style={styles.minTemp}>{Math.round(day.day.mintemp_c)}°</Text>
          </View>
        </View>
      </View>

      <ChevronRight size={20} color="#999" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  dateContainer: {
    flex: 1,
  },
  date: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  weatherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1.5,
  },
  icon: {
    width: 50,
    height: 50,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  condition: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  maxTemp: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  separator: {
    fontSize: 16,
    color: '#999',
    marginHorizontal: 4,
  },
  minTemp: {
    fontSize: 18,
    fontWeight: '500',
    color: '#666',
  },
});
