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

export default function SchemesScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const govtSchemes = [
    { id: 'sch1', title: 'PM-KISAN Samman Nidhi', budget: '₹12,000 Cr', beneficiaries: '11.8 Cr Farmers', status: 'Active' },
    { id: 'sch2', title: 'Pradhan Mantri Fasal Bima Yojana', budget: '₹8,500 Cr', beneficiaries: '4.2 Cr Farmers', status: 'Active' },
    { id: 'sch3', title: 'Per Drop More Crop (Irrigation)', budget: '₹4,000 Cr', beneficiaries: '1.5 Cr Farmers', status: 'Active' },
    { id: 'sch4', title: 'Rashtriya Krishi Vikas Yojana', budget: '₹6,800 Cr', beneficiaries: '85 Lakh Farmers', status: 'Review' },
  ];

  const filtered = govtSchemes.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNewScheme = () => {
    Alert.alert("Create Scheme", "New scheme proposal form coming soon!");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Agri Schemes</Text>
          <Text style={styles.headerSubtitle}>Agriculture Dept. • Active subsidies</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={handleAddNewScheme}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search schemes..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {filtered.map(scheme => (
            <View key={scheme.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.schemeTitle}>{scheme.title}</Text>
                <View style={[
                  styles.statusBadge, 
                  scheme.status === 'Active' ? styles.badgeActive : styles.badgeReview
                ]}>
                  <Text style={[
                    styles.badgeText, 
                    scheme.status === 'Active' ? { color: '#059669' } : { color: '#D97706' }
                  ]}>
                    {scheme.status}
                  </Text>
                </View>
              </View>

              <View style={styles.detailsRow}>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Subsidies Allocated</Text>
                  <Text style={styles.detailValue}>{scheme.budget}</Text>
                </View>
                <View style={styles.detailCol}>
                  <Text style={styles.detailLabel}>Beneficiaries Covered</Text>
                  <Text style={styles.detailValue}>{scheme.beneficiaries}</Text>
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
    color: '#10B981',
    fontWeight: '700',
    marginTop: 2,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#10B981',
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
  schemeTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeActive: {
    backgroundColor: '#D1FAE5',
  },
  badgeReview: {
    backgroundColor: '#FEF3C7',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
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
