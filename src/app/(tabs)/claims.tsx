import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Alert
} from 'react-native';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ClaimsScreen() {
  const activeClaims = [
    { id: 'cl1', holder: 'Ramesh Kumar', type: 'Crop Insurance', value: '₹24,650', status: 'Approved' },
    { id: 'cl2', holder: 'Suresh Babu', type: 'Livestock Insurance', value: '₹18,300', status: 'Approved' },
    { id: 'cl3', holder: 'Lakshmi Devi', type: 'Crop Insurance', value: '₹21,000', status: 'Pending' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Claim Filings</Text>
        <Text style={styles.headerSubtitle}>Verify crop loss & livestock claims</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {activeClaims.map((claim) => (
            <View key={claim.id} style={styles.card}>
              <View style={styles.cardTop}>
                <View>
                  <Text style={styles.holderName}>{claim.holder}</Text>
                  <Text style={styles.policyDetails}>{claim.type}</Text>
                </View>
                <View style={[
                  styles.badge,
                  claim.status === 'Approved' ? styles.badgeApproved : styles.badgePending
                ]}>
                  <Text style={[
                    styles.badgeText,
                    claim.status === 'Approved' ? { color: '#059669' } : { color: '#D97706' }
                  ]}>{claim.status}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.bottomRow}>
                <View>
                  <Text style={styles.valLabel}>Claim Valuation</Text>
                  <Text style={styles.valAmount}>{claim.value}</Text>
                </View>
                <View style={styles.actionsRow}>
                  {claim.status === 'Pending' && (
                    <TouchableOpacity 
                      style={styles.approveBtn}
                      onPress={() => Alert.alert("Approve Claim", "Verify document audits to settle claims.")}
                    >
                      <Text style={styles.approveBtnText}>Approve</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity 
                    style={[styles.approveBtn, { backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB' }]}
                    onPress={() => Alert.alert("Audit Logs", "Opening crop yield satellite survey logs.")}
                  >
                    <Text style={[styles.approveBtnText, { color: '#4B5563' }]}>Audit Logs</Text>
                  </TouchableOpacity>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  listContainer: {
    gap: 16,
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
    alignItems: 'flex-start',
  },
  holderName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  policyDetails: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 3,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeApproved: {
    backgroundColor: '#D1FAE5',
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
  valLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  valAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  approveBtn: {
    backgroundColor: '#E11D48',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  approveBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
