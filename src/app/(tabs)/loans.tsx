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

export default function LoansScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const bankLoans = [
    { id: 'l1', applicant: 'Ramesh Kumar', type: 'KCC Loan', amount: '₹1,50,000', status: 'Pending' },
    { id: 'l2', applicant: 'Suresh Babu', type: 'Equipment Loan', amount: '₹2,50,000', status: 'Approved' },
    { id: 'l3', applicant: 'Lakshmi Devi', type: 'Agriculture Loan', amount: '₹1,00,000', status: 'Pending' },
  ];

  const filtered = bankLoans.filter(l => 
    l.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Loan Accounts</Text>
          <Text style={styles.headerSubtitle}>Grameen Bank • Credit Ledgers</Text>
        </View>
      </View>

      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search applications..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {filtered.map(loan => (
            <View key={loan.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.holderName}>{loan.applicant}</Text>
                <View style={[
                  styles.statusBadge, 
                  loan.status === 'Approved' ? styles.badgeApproved : styles.badgePending
                ]}>
                  <Text style={[
                    styles.badgeText, 
                    loan.status === 'Approved' ? { color: '#0F766E' } : { color: '#D97706' }
                  ]}>
                    {loan.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.policyType}>{loan.type}</Text>

              <View style={styles.divider} />

              <View style={styles.bottomRow}>
                <View>
                  <Text style={styles.detailLabel}>Loan Amount</Text>
                  <Text style={styles.detailValue}>{loan.amount}</Text>
                </View>
                {loan.status === 'Pending' && (
                  <TouchableOpacity 
                    style={styles.actionBtn}
                    onPress={() => Alert.alert("Approve Loan", `Confirm disbursement of ${loan.amount} to ${loan.applicant}?`)}
                  >
                    <Text style={styles.actionBtnText}>Approve</Text>
                  </TouchableOpacity>
                )}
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
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#0F766E',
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
  badgeApproved: {
    backgroundColor: '#CCFBF1',
  },
  badgePending: {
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
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  actionBtn: {
    backgroundColor: '#0F766E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
