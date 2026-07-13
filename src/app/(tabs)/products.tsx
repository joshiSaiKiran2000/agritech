import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Image,
  Alert
} from 'react-native';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// Load crop/fertilizer images
const paddySeedsImage = require('../../../assets/images/paddy_seeds.png');
const ureaImage = require('../../../assets/images/urea.png');
const dapImage = require('../../../assets/images/dap.png');

export default function ProductsScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const vendorProducts = [
    { id: 'vs1', name: 'Paddy Seeds', price: '₹950 / kg', status: 'In Stock', img: paddySeedsImage },
    { id: 'vs2', name: 'Urea Fertilizer', price: '₹266 / bag', status: 'In Stock', img: ureaImage },
    { id: 'vs3', name: 'DAP Fertilizer', price: '₹1350 / bag', status: 'Low Stock', img: dapImage },
  ];

  const filtered = vendorProducts.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNewProduct = () => {
    Alert.alert("New Product", "Add product form coming soon!");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Products</Text>
          <Text style={styles.headerSubtitle}>Krishi Seeds & Agro • Inventory</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={handleAddNewProduct}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {filtered.map(product => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.productLeft}>
                <View style={styles.imageContainer}>
                  <Image source={product.img} style={styles.productImage} />
                </View>
                <View style={styles.infoCol}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productPrice}>{product.price}</Text>
                </View>
              </View>

              <View style={[
                styles.statusBadge,
                product.status === 'In Stock' ? styles.badgeInStock : styles.badgeLowStock
              ]}>
                <Text style={[
                  styles.statusText,
                  product.status === 'In Stock' ? { color: '#059669' } : { color: '#D97706' }
                ]}>
                  {product.status}
                </Text>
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
    color: '#4F46E5',
    fontWeight: '700',
    marginTop: 2,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4F46E5',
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
    gap: 12,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  imageContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: 38,
    height: 38,
    resizeMode: 'contain',
  },
  infoCol: {
    justifyContent: 'center',
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  productPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  badgeInStock: {
    backgroundColor: '#D1FAE5',
  },
  badgeLowStock: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
