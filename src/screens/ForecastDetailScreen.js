import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {
  ArrowLeft,
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Gauge,
  CloudRain,
  Sunrise,
  Sunset,
  Moon,
} from 'lucide-react-native';

export default function ForecastDetailScreen({ route, navigation }) {
  const { day } = route.params;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const days = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
  };

  const DetailRow = ({ icon: Icon, label, value, iconColor = '#667eea' }) => (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>
        <Icon size={24} color={iconColor} />
      </View>
      <View style={styles.detailContent}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Forecast Details</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.mainCard}>
            <Text style={styles.date}>{formatDate(day.date)}</Text>

            <View style={styles.weatherMain}>
              <Image
                source={{ uri: `https:${day.day.condition.icon}` }}
                style={styles.weatherIcon}
              />
              <View style={styles.tempContainer}>
                <Text style={styles.maxTemp}>
                  {Math.round(day.day.maxtemp_c)}°
                </Text>
                <Text style={styles.tempSeparator}>/</Text>
                <Text style={styles.minTemp}>
                  {Math.round(day.day.mintemp_c)}°
                </Text>
              </View>
            </View>

            <Text style={styles.condition}>{day.day.condition.text}</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.sectionTitle}>Weather Details</Text>

            <DetailRow
              icon={Thermometer}
              label="Average Temperature"
              value={`${Math.round(day.day.avgtemp_c)}°C`}
              iconColor="#ef4444"
            />

            <DetailRow
              icon={Droplets}
              label="Humidity"
              value={`${day.day.avghumidity}%`}
              iconColor="#3b82f6"
            />

            <DetailRow
              icon={Wind}
              label="Wind Speed"
              value={`${day.day.maxwind_kph} km/h`}
              iconColor="#10b981"
            />

            <DetailRow
              icon={Eye}
              label="Visibility"
              value={`${day.day.avgvis_km} km`}
              iconColor="#8b5cf6"
            />

            <DetailRow
              icon={CloudRain}
              label="Chance of Rain"
              value={`${day.day.daily_chance_of_rain}%`}
              iconColor="#06b6d4"
            />

            <DetailRow
              icon={Gauge}
              label="UV Index"
              value={day.day.uv}
              iconColor="#f59e0b"
            />
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.sectionTitle}>Sun & Moon</Text>

            <DetailRow
              icon={Sunrise}
              label="Sunrise"
              value={day.astro.sunrise}
              iconColor="#fbbf24"
            />

            <DetailRow
              icon={Sunset}
              label="Sunset"
              value={day.astro.sunset}
              iconColor="#f97316"
            />

            <DetailRow
              icon={Moon}
              label="Moon Phase"
              value={day.astro.moon_phase}
              iconColor="#6366f1"
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  headerSpacer: {
    width: 32,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  mainCard: {
    backgroundColor: '#667eea',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  date: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  weatherIcon: {
    width: 80,
    height: 80,
    marginRight: 16,
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  maxTemp: {
    fontSize: 56,
    fontWeight: '800',
    color: '#fff',
  },
  tempSeparator: {
    fontSize: 40,
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.7)',
    marginHorizontal: 8,
  },
  minTemp: {
    fontSize: 48,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  condition: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  detailIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
});
