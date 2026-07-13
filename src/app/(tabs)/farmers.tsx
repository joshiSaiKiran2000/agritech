import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Dimensions
} from 'react-native';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface FarmerRecord {
  id: string;
  name: string;
  village: string;
  landArea: string;
  primaryCrop: string;
  status: 'Verified' | 'Pending';
}

export default function FarmersScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const fpoFarmers: FarmerRecord[] = [
    { id: 'f1', name: 'Ramesh Gowda', village: 'Rampura', landArea: '4.5 Acres', primaryCrop: 'Paddy', status: 'Verified' },
    { id: 'f2', name: 'Siddaramaiah K.', village: 'Mandya', landArea: '6.2 Acres', primaryCrop: 'Ragi', status: 'Verified' },
    { id: 'f3', name: 'Manjunath Swamy', village: 'Rampura', landArea: '3.1 Acres', primaryCrop: 'Tomato', status: 'Verified' },
    { id: 'f4', name: 'Puttaiah Naik', village: 'Hassan', landArea: '5.8 Acres', primaryCrop: 'Maize', status: 'Pending' },
    { id: 'f5', name: 'Girish Prasad', village: 'Mandya', landArea: '2.4 Acres', primaryCrop: 'Paddy', status: 'Verified' },
  ];

  const filtered = fpoFarmers.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.primaryCrop.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FPO Farmers</Text>
        <Text style={styles.headerSubtitle}>Sahakar FPO • {fpoFarmers.length} Total</Text>
      </View>

      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, village, crop..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {filtered.map(farmer => (
            <View key={farmer.id} style={styles.farmerCard}>
              <View style={styles.cardHeader}>
                <View style={styles.farmerAvatarBg}>
                  <Ionicons name="person" size={20} color={Colors.light.primary} />
                </View>
                <View style={styles.headerText}>
                  <Text style={styles.farmerName}>{farmer.name}</Text>
                  <Text style={styles.farmerVillage}>{farmer.village}</Text>
                </View>
                <View style={[
                  styles.statusBadge, 
                  farmer.status === 'Verified' ? styles.statusVerified : styles.statusPending
                ]}>
                  <Text style={[
                    styles.statusText,
                    farmer.status === 'Verified' ? { color: '#059669' } : { color: '#D97706' }
                  ]}>
                    {farmer.status}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.detailsRow}>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Land Area</Text>
                  <Text style={styles.detailValue}>{farmer.landArea}</Text>
                </View>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Primary Crop</Text>
                  <Text style={styles.detailValue}>{farmer.primaryCrop}</Text>
                </View>
              </View>
            </View>
          ))}

          {filtered.length === 0 && (
            <Text style={styles.noResultsText}>No farmers found matching your search.</Text>
          )}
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
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.light.primary,
    fontWeight: '700',
    marginTop: 2,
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
  farmerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.01,
    shadowRadius: 4,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  farmerAvatarBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F2ED',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
  },
  farmerName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  farmerVillage: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusVerified: {
    backgroundColor: '#D1FAE5',
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 12,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginTop: 2,
  },
  noResultsText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 40,
  },
});
