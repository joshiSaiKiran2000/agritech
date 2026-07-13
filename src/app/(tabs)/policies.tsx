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

export default function PoliciesScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const insurancePolicies = [
    { id: 'p1', holder: 'Ramesh Kumar', type: 'Crop Insurance', cover: '₹2,50,000', premium: '₹5,000 / yr', status: 'Active' },
    { id: 'p2', holder: 'Suresh Babu', type: 'Livestock Insurance', cover: '₹1,50,000', premium: '₹3,200 / yr', status: 'Active' },
    { id: 'p3', holder: 'Lakshmi Devi', type: 'Crop Insurance', cover: '₹3,00,000', premium: '₹6,000 / yr', status: 'Pending Review' },
  ];

  const filtered = insurancePolicies.filter(p => 
    p.holder.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNewPolicy = () => {
    Alert.alert("New Policy", "Policy generation form coming soon!");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Agri Policies</Text>
          <Text style={styles.headerSubtitle}>Bharat Insurance • Coverage Ledger</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={handleAddNewPolicy}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search policies..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {filtered.map(policy => (
            <View key={policy.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.holderName}>{policy.holder}</Text>
                <View style={[
                  styles.statusBadge, 
                  policy.status === 'Active' ? styles.badgeActive : styles.badgeReview
                ]}>
                  <Text style={[
                    styles.badgeText, 
                    policy.status === 'Active' ? { color: '#E11D48' } : { color: '#D97706' }
                  ]}>
                    {policy.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.policyType}>{policy.type}</Text>

              <View style={styles.divider} />

              <View style={styles.detailsRow}>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Sum Insured</Text>
                  <Text style={styles.detailValue}>{policy.cover}</Text>
                </View>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Premium Cost</Text>
                  <Text style={styles.detailValue}>{policy.premium}</Text>
                </View>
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
    color: '#E11D48',
    fontWeight: '700',
    marginTop: 2,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E11D48',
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
    marginBottom: 4,
  },
  holderName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  policyType: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeActive: {
    backgroundColor: '#FFE4E6',
  },
  badgeReview: {
    backgroundColor: '#FEF3C7',
  },
  badgeText: {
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
});
