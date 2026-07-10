import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions,
  FlatList,
  Alert
} from 'react-native';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface BuyerDemandItem {
  id: string;
  cropName: string;
  buyerName: string;
  pricePerKg: number;
  qtyNeeded: string;
  location: string;
}

interface VendorListingItem {
  id: string;
  itemName: string;
  vendorName: string;
  price: string;
  type: string; // seed, fertilizer, pesticide
  verified: boolean;
}

export default function MarketScreen() {
  const [activeTab, setActiveTab] = useState<'buyer' | 'vendor'>('buyer');
  const [unlockedContacts, setUnlockedContacts] = useState<{[key: string]: boolean}>({});

  // Mock data for Buyer Demands
  const buyerDemands: BuyerDemandItem[] = [
    {
      id: 'b1',
      cropName: 'Onion-VerTest2',
      buyerName: 'TEST_VerBuyer2',
      pricePerKg: 22,
      qtyNeeded: '700 kg',
      location: 'Pune'
    },
    {
      id: 'b2',
      cropName: 'Potato-Jyoti',
      buyerName: 'FreshCorp Foods',
      pricePerKg: 18,
      qtyNeeded: '1200 kg',
      location: 'Nashik Mandi'
    },
    {
      id: 'b3',
      cropName: 'Tomato-Hybrid',
      buyerName: 'Kalyan Traders',
      pricePerKg: 35,
      qtyNeeded: '500 kg',
      location: 'Mumbai'
    }
  ];

  // Mock data for Vendor Listings
  const vendorListings: VendorListingItem[] = [
    {
      id: 'v1',
      itemName: 'Hybrid Rice XZ',
      vendorName: 'TEST_VerVendor - seed',
      price: '₹60/kg',
      type: 'Seed',
      verified: true
    },
    {
      id: 'v2',
      itemName: 'N-P-K Organic Fertilizer',
      vendorName: 'BioGrow India Ltd',
      price: '₹450/bag',
      type: 'Fertilizer',
      verified: true
    },
    {
      id: 'v3',
      itemName: 'Premium Wheat Seeds',
      vendorName: 'Sahyadri Seeds Inc',
      price: '₹85/kg',
      type: 'Seed',
      verified: false
    }
  ];

  const handleRequestContact = (id: string, name: string) => {
    if (unlockedContacts[id]) {
      Alert.alert("Contact Details", `Phone: +91 98234 ${Math.floor(10000 + Math.random() * 90000)}\nEmail: contact@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`);
    } else {
      Alert.alert(
        "Request Contact",
        `Would you like to request connection with ${name}?`,
        [
          { text: "Cancel", style: "cancel" },
          { 
            text: "Request", 
            onPress: () => {
              setUnlockedContacts(prev => ({ ...prev, [id]: true }));
              Alert.alert("Success", "Contact request approved! Tap again to view contact information.");
            }
          }
        ]
      );
    }
  };

  const renderBuyerDemandCard = (item: BuyerDemandItem) => {
    const isUnlocked = unlockedContacts[item.id];
    return (
      <View key={item.id} style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.cropName}</Text>
          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>₹{item.pricePerKg}/kg</Text>
          </View>
        </View>
        
        <Text style={styles.cardSubtitle}>{item.buyerName}</Text>
        
        <View style={styles.metadataRow}>
          <View style={styles.metaBadge}>
            <Ionicons name="cube-outline" size={13} color="#4B5563" />
            <Text style={styles.metaBadgeText}>{item.qtyNeeded} needed</Text>
          </View>

          <View style={styles.metaBadge}>
            <Ionicons name="location-outline" size={13} color="#4B5563" />
            <Text style={styles.metaBadgeText}>{item.location}</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.contactBtn, isUnlocked ? styles.contactBtnUnlocked : null]}
          onPress={() => handleRequestContact(item.id, item.buyerName)}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={isUnlocked ? "call" : "lock-closed"} 
            size={15} 
            color={isUnlocked ? "#FFFFFF" : Colors.light.primary} 
            style={styles.contactBtnIcon}
          />
          <Text style={[styles.contactBtnText, isUnlocked ? styles.contactBtnTextUnlocked : null]}>
            {isUnlocked ? "Call Buyer" : "Request Contact"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderVendorListingCard = (item: VendorListingItem) => {
    const isUnlocked = unlockedContacts[item.id];
    return (
      <View key={item.id} style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.vendorItemLeft}>
            <View style={styles.leafIconBox}>
              <Ionicons name="leaf" size={18} color={Colors.light.primary} />
            </View>
            <View>
              <Text style={styles.cardTitle}>{item.itemName}</Text>
              <View style={styles.vendorSubRow}>
                <Text style={styles.cardSubtitle}>{item.vendorName}</Text>
                <Text style={styles.dotSeparator}>•</Text>
                <Text style={styles.vendorType}>{item.type}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>{item.price}</Text>
            {item.verified && (
              <View style={styles.verifiedRow}>
                <Ionicons name="checkmark-circle" size={12} color="#059669" />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.contactBtn, isUnlocked ? styles.contactBtnUnlocked : null]}
          onPress={() => handleRequestContact(item.id, item.vendorName)}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={isUnlocked ? "call" : "lock-closed"} 
            size={15} 
            color={isUnlocked ? "#FFFFFF" : Colors.light.primary} 
            style={styles.contactBtnIcon}
          />
          <Text style={[styles.contactBtnText, isUnlocked ? styles.contactBtnTextUnlocked : null]}>
            {isUnlocked ? "Call Vendor" : "Request Contact"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Upper header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Marketplace</Text>
          <Text style={styles.locationSub}>Buyer demand & vendor catalog — powered by KrishiSetu</Text>
        </View>

        {/* Machinery Rental & Insurance Options (at top) */}
        <View style={styles.topShortcutsContainer}>
          <TouchableOpacity style={styles.shortcutCard} onPress={() => Alert.alert("Machinery Rental", "Browse available tractors, seeders, and harvesters for rent in Nashik Rural.")}>
            <View style={[styles.shortcutIconCircle, { backgroundColor: '#EFF6FF' }]}>
              <Ionicons name="construct" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.shortcutText}>Machinery Rental</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shortcutCard} onPress={() => Alert.alert("Agri Insurance", "Explore government and private crop insurance schemes for the current Rabi season.")}>
            <View style={[styles.shortcutIconCircle, { backgroundColor: '#ECFDF5' }]}>
              <Ionicons name="shield-checkmark" size={20} color="#10B981" />
            </View>
            <Text style={styles.shortcutText}>Agri Insurance</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'buyer' ? styles.tabActive : null]}
            onPress={() => setActiveTab('buyer')}
          >
            <Ionicons name="people" size={16} color={activeTab === 'buyer' ? '#FFFFFF' : Colors.light.primary} style={styles.tabIcon} />
            <Text style={[styles.tabText, activeTab === 'buyer' ? styles.tabTextActive : null]}>Buyer Demand</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'vendor' ? styles.tabActive : null]}
            onPress={() => setActiveTab('vendor')}
          >
            <Ionicons name="storefront" size={16} color={activeTab === 'vendor' ? '#FFFFFF' : Colors.light.primary} style={styles.tabIcon} />
            <Text style={[styles.tabText, activeTab === 'vendor' ? styles.tabTextActive : null]}>Vendor Listings</Text>
          </TouchableOpacity>
        </View>

        {/* Listing cards */}
        {activeTab === 'buyer' ? (
          <View style={styles.cardsContainer}>
            {buyerDemands.map(renderBuyerDemandCard)}
          </View>
        ) : (
          <View style={styles.cardsContainer}>
            {vendorListings.map(renderVendorListingCard)}
          </View>
        )}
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
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.light.text,
  },
  locationSub: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 4,
  },
  topShortcutsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  shortcutCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
    gap: 10,
  },
  shortcutIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shortcutText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.light.text,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: Colors.light.primary,
    borderRadius: 99,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Colors.light.primary,
  },
  tabIcon: {
    marginRight: 6,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  cardsContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  vendorItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  leafIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.light.text,
  },
  priceBadge: {
    backgroundColor: Colors.light.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.light.accent,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  verifiedText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#059669',
  },
  cardSubtitle: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 12,
  },
  vendorSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  vendorType: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  dotSeparator: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  metadataRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  metaBadgeText: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: '600',
  },
  contactBtn: {
    borderWidth: 1.5,
    borderColor: Colors.light.primary,
    borderRadius: 12,
    height: 44,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  contactBtnUnlocked: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  contactBtnIcon: {
    marginRight: 6,
  },
  contactBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  contactBtnTextUnlocked: {
    color: '#FFFFFF',
  },
});
