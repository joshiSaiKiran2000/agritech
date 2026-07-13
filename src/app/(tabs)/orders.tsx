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

export default function OrdersScreen() {
  const activeOrders = [
    { id: 'o1', farmer: 'Ramesh Gowda', crop: 'Tomato', qty: '4,000 kg', amount: '₹1,20,000', status: 'In Transit' },
    { id: 'o2', farmer: 'Siddaramaiah K.', crop: 'Paddy', qty: '20,000 kg', amount: '₹5,80,000', status: 'Dispatched' },
    { id: 'o3', farmer: 'Manjunath Swamy', crop: 'Tomato', qty: '2,500 kg', amount: '₹75,000', status: 'Pending Verification' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <Text style={styles.headerSubtitle}>Active purchases & contract tracking</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {activeOrders.map((order) => (
            <View key={order.id} style={styles.card}>
              <View style={styles.cardTop}>
                <View>
                  <Text style={styles.farmerName}>{order.farmer}</Text>
                  <Text style={styles.cropDetails}>{order.crop} • {order.qty}</Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{order.status}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.bottomRow}>
                <View>
                  <Text style={styles.amountLabel}>Total Value</Text>
                  <Text style={styles.amountVal}>{order.amount}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.trackBtn}
                  onPress={() => Alert.alert("Track Order", `Tracking status: ${order.status}`)}
                >
                  <Text style={styles.trackBtnText}>Track Order</Text>
                </TouchableOpacity>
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
    color: '#D97706',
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
  farmerName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  cropDetails: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 3,
  },
  badge: {
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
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
  amountLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  amountVal: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 1,
  },
  trackBtn: {
    backgroundColor: '#D97706',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  trackBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
