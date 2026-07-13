import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Alert
} from 'react-native';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DemandsScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const buyerDemands = [
    { id: 'bd1', crop: 'Tomato', quantity: '10,000 kg', date: '20 Jun 2024', location: 'Rampura, Mandya', status: 'Active' },
    { id: 'bd2', crop: 'Paddy', quantity: '50,000 kg', date: '25 Jun 2024', location: 'Mandya, Karnataka', status: 'Active' },
    { id: 'bd3', crop: 'Ragi', quantity: '5,000 kg', date: '16 Jun 2024', location: 'Mandya, Karnataka', status: 'Active' },
    { id: 'bd4', crop: 'Maize', quantity: '8,000 kg', date: '22 Jun 2024', location: 'Hassan, Karnataka', status: 'Closed' },
  ];

  const filtered = buyerDemands.filter(d => 
    d.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePostNewDemand = () => {
    Alert.alert("New Demand", "Add crop demand form coming soon!");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Demands</Text>
          <Text style={styles.headerSubtitle}>Agro Foods Pvt. Ltd. • Active listings</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={handlePostNewDemand}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search crop demands..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {filtered.map(demand => (
            <View key={demand.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.cropName}>{demand.crop}</Text>
                <View style={[
                  styles.statusBadge, 
                  demand.status === 'Active' ? styles.badgeActive : styles.badgeClosed
                ]}>
                  <Text style={[
                    styles.badgeText, 
                    demand.status === 'Active' ? { color: '#D97706' } : { color: '#6B7280' }
                  ]}>
                    {demand.status}
                  </Text>
                </View>
              </View>

              <View style={styles.detailsRow}>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Quantity</Text>
                  <Text style={styles.detailValue}>{demand.quantity}</Text>
                </View>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Needed By</Text>
                  <Text style={styles.detailValue}>{demand.date}</Text>
                </View>
              </View>

              <View style={styles.locationRow}>
                <Ionicons name="location-sharp" size={14} color="#9CA3AF" />
                <Text style={styles.locationText}>{demand.location}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#D97706',
    fontWeight: '700',
    marginTop: 2,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D97706',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    marginHorizontal: 20,
    height: 48,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  listContainer: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 16,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  cropName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111827',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeActive: {
    backgroundColor: '#FEF3C7',
  },
  badgeClosed: {
    backgroundColor: '#F3F4F6',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailCol: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
  },
});
