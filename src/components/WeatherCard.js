import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';
import { MapPin, Wind, Droplets } from 'lucide-react-native';

export default function WeatherCard({ weather }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [weather]);

  if (!weather) return null;

  const { location, current } = weather;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.locationContainer}>
        <MapPin size={20} color="#fff" style={styles.locationIcon} />
        <Text style={styles.location}>{location.name}</Text>
      </View>
      <Text style={styles.country}>
        {location.region}, {location.country}
      </Text>

      <View style={styles.weatherMain}>
        <Image
          source={{ uri: `https:${current.condition.icon}` }}
          style={styles.weatherIcon}
        />
        <Text style={styles.temperature}>{Math.round(current.temp_c)}°</Text>
      </View>

      <Text style={styles.condition}>{current.condition.text}</Text>

      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Droplets size={18} color="#fff" />
          <Text style={styles.detailText}>{current.humidity}%</Text>
          <Text style={styles.detailLabel}>Humidity</Text>
        </View>
        <View style={styles.detailItem}>
          <Wind size={18} color="#fff" />
          <Text style={styles.detailText}>{current.wind_kph} km/h</Text>
          <Text style={styles.detailLabel}>Wind</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailText}>{current.feelslike_c}°</Text>
          <Text style={styles.detailLabel}>Feels Like</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: 24,
    padding: 24,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    backgroundColor: '#667eea',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  locationIcon: {
    marginRight: 8,
  },
  location: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  country: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 24,
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  weatherIcon: {
    width: 100,
    height: 100,
    marginRight: 16,
  },
  temperature: {
    fontSize: 72,
    fontWeight: '800',
    color: '#fff',
  },
  condition: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.3)',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginTop: 8,
  },
  detailLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
});
