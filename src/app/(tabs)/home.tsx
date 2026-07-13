import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  ImageBackground,
  Dimensions
} from 'react-native';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { phoneNumber, userName, userRole, crops, villageStats } = useApp();
  const router = useRouter();

  // Get active crop plans count
  const activeCropsCount = crops.filter(c => c.status !== 'Harvested').length;
  // Calculate user total area
  const userTotalArea = crops.reduce((sum, c) => sum + c.landArea, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Hello {userName || 'Farmer'} 👋</Text>
            <Text style={styles.phoneText}>+91 {phoneNumber || '9999999999'}</Text>
          </View>
          <TouchableOpacity style={styles.profileBadge} onPress={() => router.push('/(tabs)/profile')}>
            <Ionicons name="person" size={20} color={Colors.light.primary} />
          </TouchableOpacity>
        </View>

        {/* Weather Card */}
        <View style={styles.weatherCard}>
          <View style={styles.weatherInfo}>
            <Text style={styles.weatherTemp}>32°C</Text>
            <Text style={styles.weatherCondition}>Partly Cloudy</Text>
            <Text style={styles.weatherLocation}>Nashik Rural, Maharashtra</Text>
          </View>
          <View style={styles.weatherIconContainer}>
            <Ionicons name="partly-sunny" size={56} color="#FFD166" />
            <Text style={styles.weatherHumid}>Hum: 62% | Wind: 12 km/h</Text>
          </View>
        </View>

        {/* Quick Stats Grid */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: '#E8F2ED' }]}>
              <Ionicons name="leaf" size={24} color={Colors.light.primary} />
            </View>
            <Text style={styles.statVal}>{userTotalArea} ac</Text>
            <Text style={styles.statLabel}>My Land Area</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: '#FFF5F4' }]}>
              <Ionicons name="time" size={24} color={Colors.light.accent} />
            </View>
            <Text style={styles.statVal}>{activeCropsCount}</Text>
            <Text style={styles.statLabel}>Active Crop Plans</Text>
          </View>
        </View>

        {/* Short-cut Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.actionItem}
            onPress={() => router.push('/new-crop-plan')}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: '#E0F2FE' }]}>
              <Ionicons name="add-circle" size={26} color="#0284C7" />
            </View>
            <Text style={styles.actionText}>Add Crop Plan</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionItem}
            onPress={() => router.push('/(tabs)/market')}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="cart" size={26} color="#D97706" />
            </View>
            <Text style={styles.actionText}>Marketplace</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionItem}
            onPress={() => router.push('/(tabs)/crops')}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: '#F3E8FF' }]}>
              <Ionicons name="bar-chart" size={26} color="#7C3AED" />
            </View>
            <Text style={styles.actionText}>Crop Advisory</Text>
          </TouchableOpacity>
        </View>

        {/* Advisory Alert Banner */}
        <View style={styles.advisoryBanner}>
          <View style={styles.advisoryHeader}>
            <Ionicons name="alert-circle" size={20} color={Colors.light.accent} />
            <Text style={styles.advisoryTitle}>Critical Community Advisory</Text>
          </View>
          <Text style={styles.advisoryText}>
            Wheat is currently being grown on 100% of Nashik Rural area. Please check the Crops dashboard and consider diversifying to avoid market oversupply and drop in selling price.
          </Text>
          <TouchableOpacity 
            style={styles.advisoryBtn}
            onPress={() => router.push('/(tabs)/crops')}
          >
            <Text style={styles.advisoryBtnText}>View Village Details</Text>
            <Ionicons name="arrow-forward" size={14} color={Colors.light.accent} />
          </TouchableOpacity>
        </View>

        {/* Dynamic Activity / Crop plans */}
        <View style={styles.recentPlanHeader}>
          <Text style={styles.sectionTitle}>My Crop Plans</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/crops')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {crops.slice(0, 2).map((crop) => (
          <View key={crop.id} style={styles.cropCard}>
            <View style={styles.cropCardLeft}>
              <View style={styles.cropIconCircle}>
                <Ionicons name="leaf" size={20} color={Colors.light.primary} />
              </View>
              <View>
                <Text style={styles.cropName}>{crop.name}</Text>
                <Text style={styles.cropDetails}>
                  {crop.landArea} acres • {crop.season}
                </Text>
              </View>
            </View>
            <View style={styles.cropCardRight}>
              <View style={[
                styles.statusBadge, 
                crop.status === 'Planned' ? styles.statusPlanned : 
                crop.status === 'Sown' ? styles.statusSown :
                crop.status === 'Growing' ? styles.statusGrowing : styles.statusHarvested
              ]}>
                <Text style={[
                  styles.statusText,
                  crop.status === 'Planned' ? { color: '#2563EB' } : 
                  crop.status === 'Sown' ? { color: '#D97706' } :
                  crop.status === 'Growing' ? { color: '#059669' } : { color: '#4B5563' }
                ]}>
                  {crop.status}
                </Text>
              </View>
              <Text style={styles.cropDates}>Harvest: {crop.harvestDateStr}</Text>
            </View>
          </View>
        ))}

        {crops.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No crops planned yet. Tap 'Add Crop Plan' to start!</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.light.text,
  },
  phoneText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  profileBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  weatherCard: {
    backgroundColor: Colors.light.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  weatherInfo: {
    flex: 1,
  },
  weatherTemp: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  weatherCondition: {
    fontSize: 16,
    color: '#E8F2ED',
    fontWeight: '600',
    marginTop: 2,
  },
  weatherLocation: {
    fontSize: 12,
    color: '#A7C4B8',
    marginTop: 8,
  },
  weatherIconContainer: {
    alignItems: 'center',
  },
  weatherHumid: {
    fontSize: 10,
    color: '#A7C4B8',
    marginTop: 6,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    width: (width - 56) / 2,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  statIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statVal: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
    width: (width - 60) / 3,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  actionIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.light.text,
    textAlign: 'center',
  },
  advisoryBanner: {
    backgroundColor: Colors.light.accentLight,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  advisoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  advisoryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.accent,
    marginLeft: 6,
  },
  advisoryText: {
    fontSize: 12,
    color: '#7F1D1D',
    lineHeight: 18,
  },
  advisoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  advisoryBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.light.accent,
    marginRight: 4,
  },
  recentPlanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  cropCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  cropCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cropIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cropName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.text,
  },
  cropDetails: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  cropCardRight: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  statusPlanned: {
    backgroundColor: '#EEF2FF',
  },
  statusSown: {
    backgroundColor: '#FEF3C7',
  },
  statusGrowing: {
    backgroundColor: '#ECFDF5',
  },
  statusHarvested: {
    backgroundColor: '#F3F4F6',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  cropDates: {
    fontSize: 10,
    color: Colors.light.textSecondary,
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  emptyText: {
    color: Colors.light.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
});
