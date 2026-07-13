import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  TextInput,
  Alert,
  Image
} from 'react-native';
import { Colors } from '@/constants/theme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Load generated local assets
const tomatoImage = require('../../../assets/images/tomato.png');
const paddyImage = require('../../../assets/images/paddy.png');
const ragiImage = require('../../../assets/images/ragi.png');
const maizeImage = require('../../../assets/images/maize.png');
const tractorImage = require('../../../assets/images/tractor.png');
const rotavatorImage = require('../../../assets/images/rotavator.png');
const harvesterImage = require('../../../assets/images/harvester.png');
const sprayerImage = require('../../../assets/images/sprayer.png');
const paddySeedsImage = require('../../../assets/images/paddy_seeds.png');
const ureaImage = require('../../../assets/images/urea.png');
const dapImage = require('../../../assets/images/dap.png');
const pesticideImage = require('../../../assets/images/pesticide.png');
const nutrientsImage = require('../../../assets/images/nutrients.png');

// Types definitions
interface BuyerDemandItem {
  id: string;
  cropName: string;
  qtyNeeded: string;
  requiredBy: string;
  location: string;
  state: string;
  percentage?: string;
}

interface VendorSupplyItem {
  id: string;
  itemName: string;
  price: string;
}

interface MachineryItem {
  id: string;
  name: string;
  price: string;
  rating: number;
}

interface InsuranceItem {
  id: string;
  title: string;
  desc: string;
  iconName: any;
  bgColor: string;
  iconColor: string;
}

interface BankItem {
  id: string;
  title: string;
  desc: string;
  iconName: any;
  bgColor: string;
  iconColor: string;
  actionText: string;
}

// Buyer crop images mapping
const CROP_IMAGES: { [key: string]: any } = {
  bd1: tomatoImage,
  bd2: paddyImage,
  bd3: ragiImage,
  bd4: maizeImage,
};

// Buyer crop pale background colors mapping
const CROP_BG_COLORS: { [key: string]: string } = {
  bd1: '#FEF2F2', // pale red
  bd2: '#FEFCE8', // pale yellow
  bd3: '#FAF5F0', // pale brown
  bd4: '#FEFCE8', // pale yellow
};

// Vendor images mapping
const VENDOR_IMAGES: { [key: string]: any } = {
  vs1: paddySeedsImage, // Paddy Seeds
  vs2: ureaImage, // Urea
  vs3: dapImage, // DAP
  vs4: pesticideImage, // Pesticide
  vs5: nutrientsImage, // Nutrients
  vs6: { uri: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?w=200&auto=format&fit=crop&q=80' }, // Drip Kit
};

// Machinery images mapping
const MACHINERY_IMAGES: { [key: string]: any } = {
  mr1: tractorImage,
  mr2: rotavatorImage,
  mr3: harvesterImage,
  mr4: sprayerImage,
};

export default function MarketScreen() {
  const [currentScreen, setCurrentScreen] = useState<'main' | 'buyer_demands' | 'vendor_supplies' | 'machinery_rental' | 'insurance' | 'banks'>('main');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Mock Data for Buyer Demands
  const buyerDemands: BuyerDemandItem[] = [
    {
      id: 'bd1',
      cropName: 'Tomato',
      qtyNeeded: '10,000 kg',
      requiredBy: '20 Jun 2024',
      location: 'Rampura',
      state: 'Mandya',
      percentage: '40%'
    },
    {
      id: 'bd2',
      cropName: 'Paddy',
      qtyNeeded: '50,000 kg',
      requiredBy: '25 Jun 2024',
      location: 'Mandya',
      state: 'Karnataka'
    },
    {
      id: 'bd3',
      cropName: 'Ragi',
      qtyNeeded: '5,000 kg',
      requiredBy: '18 Jun 2024',
      location: 'Mandya',
      state: 'Karnataka'
    },
    {
      id: 'bd4',
      cropName: 'Maize',
      qtyNeeded: '8,000 kg',
      requiredBy: '22 Jun 2024',
      location: 'Hassan',
      state: 'Karnataka'
    }
  ];

  // 2. Mock Data for Vendor Supplies
  const vendorSupplies: VendorSupplyItem[] = [
    {
      id: 'vs1',
      itemName: 'Paddy Seeds',
      price: '₹950 / kg'
    },
    {
      id: 'vs2',
      itemName: 'Urea Fertilizer',
      price: '₹266 / bag'
    },
    {
      id: 'vs3',
      itemName: 'DAP Fertilizer',
      price: '₹1350 / bag'
    },
    {
      id: 'vs4',
      itemName: 'Organic Pesticide',
      price: '₹480 / bottle'
    },
    {
      id: 'vs5',
      itemName: 'Micronutrients',
      price: '₹220 / pack'
    },
    {
      id: 'vs6',
      itemName: 'Drip Irrigation Kit',
      price: '₹2,500 / kit'
    }
  ];

  // 3. Mock Data for Machinery Rental
  const machineryRental: MachineryItem[] = [
    {
      id: 'mr1',
      name: 'Tractor',
      price: '₹1200 / hr',
      rating: 4.5
    },
    {
      id: 'mr2',
      name: 'Rotavator',
      price: '₹800 / hr',
      rating: 4.2
    },
    {
      id: 'mr3',
      name: 'Harvester',
      price: '₹2500 / hr',
      rating: 4.7
    },
    {
      id: 'mr4',
      name: 'Sprayer',
      price: '₹600 / hr',
      rating: 4.3
    }
  ];

  // 4. Mock Data for Insurance
  const insuranceProducts: InsuranceItem[] = [
    {
      id: 'ins1',
      title: 'Crop Insurance',
      desc: 'Protect your crops',
      iconName: 'leaf',
      bgColor: '#ECFDF5',
      iconColor: '#10B981'
    },
    {
      id: 'ins2',
      title: 'Livestock Insurance',
      desc: 'Protect your animals',
      iconName: 'paw',
      bgColor: '#FEF3C7',
      iconColor: '#D97706'
    },
    {
      id: 'ins3',
      title: 'Health Insurance',
      desc: 'For you and your family',
      iconName: 'heart',
      bgColor: '#E0F2FE',
      iconColor: '#0284C7'
    },
    {
      id: 'ins4',
      title: 'PMFBY',
      desc: 'Government Scheme',
      iconName: 'ribbon',
      bgColor: '#FEFCE8',
      iconColor: '#D97706'
    }
  ];

  // 5. Mock Data for Banks
  const bankProducts: BankItem[] = [
    {
      id: 'bk1',
      title: 'KCC Loan',
      desc: 'Kisan Credit Card easy credit access',
      iconName: 'wallet',
      bgColor: '#E8F2ED',
      iconColor: '#144D39',
      actionText: 'Apply Now'
    },
    {
      id: 'bk2',
      title: 'Agriculture Loan',
      desc: 'Low interest rates for agricultural activities',
      iconName: 'cash',
      bgColor: '#EFF6FF',
      iconColor: '#3B82F6',
      actionText: 'Apply Now'
    },
    {
      id: 'bk3',
      title: 'Equipment Loan',
      desc: 'Hassle-free financing for new machinery',
      iconName: 'construct',
      bgColor: '#FEF3C7',
      iconColor: '#D97706',
      actionText: 'Apply Now'
    },
    {
      id: 'bk4',
      title: 'Government Schemes',
      desc: 'Check eligibility for interest subventions',
      iconName: 'document-text',
      bgColor: '#ECFDF5',
      iconColor: '#10B981',
      actionText: 'View'
    }
  ];

  const handleApplyAction = (title: string) => {
    Alert.alert(
      "Application Request",
      `Would you like to register/apply for ${title}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Yes, Apply", 
          onPress: () => Alert.alert("Success", `Your application request for ${title} has been submitted! Our executive will contact you shortly.`)
        }
      ]
    );
  };

  const handleBackToMain = () => {
    setSearchQuery('');
    setCurrentScreen('main');
  };

  // --- Sub-Screen Renders ---

  // 1. MAIN HUD
  const renderMainScreen = () => {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Marketplace Title */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Marketplace</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search crops, seeds, machinery..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
            }}
          />
        </View>

        {/* Category Grid */}
        <View style={styles.gridSection}>
          <View style={styles.categoryGrid}>
            {/* First Row: 3 items */}
            <View style={styles.categoryRow}>
              {/* Category: Buyer Demand */}
              <TouchableOpacity 
                style={styles.categoryCard} 
                onPress={() => setCurrentScreen('buyer_demands')}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIconContainer, { backgroundColor: '#FFFBEB' }]}>
                  <Ionicons name="document-text" size={22} color="#D97706" />
                </View>
                <Text style={styles.categoryText}>Buyer Demand</Text>
              </TouchableOpacity>

              {/* Category: Vendor Supplies */}
              <TouchableOpacity 
                style={styles.categoryCard} 
                onPress={() => setCurrentScreen('vendor_supplies')}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIconContainer, { backgroundColor: '#F5F3FF' }]}>
                  <Ionicons name="storefront" size={22} color="#7C3AED" />
                </View>
                <Text style={styles.categoryText}>Vendor Supplies</Text>
              </TouchableOpacity>

              {/* Category: Machinery Rental */}
              <TouchableOpacity 
                style={styles.categoryCard} 
                onPress={() => setCurrentScreen('machinery_rental')}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIconContainer, { backgroundColor: '#FFF5F5' }]}>
                  <Ionicons name="construct" size={22} color="#E53E3E" />
                </View>
                <Text style={styles.categoryText}>Machinery Rental</Text>
              </TouchableOpacity>
            </View>

            {/* Second Row: Remaining 3 items */}
            <View style={styles.categoryRow}>
              {/* Category: Insurance */}
              <TouchableOpacity 
                style={styles.categoryCard} 
                onPress={() => setCurrentScreen('insurance')}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIconContainer, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name="shield-checkmark" size={22} color="#059669" />
                </View>
                <Text style={styles.categoryText}>Insurance</Text>
              </TouchableOpacity>

              {/* Category: Banks */}
              <TouchableOpacity 
                style={styles.categoryCard} 
                onPress={() => setCurrentScreen('banks')}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIconContainer, { backgroundColor: '#EFF6FF' }]}>
                  <Ionicons name="card" size={22} color="#2563EB" />
                </View>
                <Text style={styles.categoryText}>Banks</Text>
              </TouchableOpacity>

              {/* Category: All Categories */}
              <TouchableOpacity 
                style={styles.categoryCard} 
                onPress={() => Alert.alert("Categories", "No additional categories available currently.")}
                activeOpacity={0.8}
              >
                <View style={[styles.categoryIconContainer, { backgroundColor: '#F3F4F6' }]}>
                  <Ionicons name="grid" size={22} color="#4B5563" />
                </View>
                <Text style={styles.categoryText}>All Categories</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Buyer Demands Preview List */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>Buyer Demands</Text>
          <TouchableOpacity onPress={() => setCurrentScreen('buyer_demands')}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.demandsList}>
          {buyerDemands.slice(0, 2).map((item) => {
            return (
              <View key={item.id} style={styles.demandListItem}>
                <View style={styles.demandItemLeft}>
                  <View style={[styles.cropThumbContainerSmall, { backgroundColor: CROP_BG_COLORS[item.id] || '#F3F4F6' }]}>
                    <Image source={CROP_IMAGES[item.id]} style={styles.cropThumbSmallImage} />
                  </View>
                  <View style={{ marginLeft: 6 }}>
                    <Text style={styles.demandCropName}>{item.cropName}</Text>
                    <Text style={styles.demandQty}>{item.qtyNeeded}</Text>
                    <Text style={styles.demandDate}>By {item.requiredBy}</Text>
                  </View>
                </View>
                <View style={styles.demandItemRight}>
                  {item.percentage && (
                    <View style={styles.percentageBadge}>
                      <Text style={styles.percentageText}>{item.percentage}</Text>
                    </View>
                  )}
                  <Text style={styles.demandLocation}>{item.location}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    );
  };

  // Helper render for sub-view headers
  const renderSubHeader = (title: string) => {
    return (
      <View style={styles.subHeader}>
        <TouchableOpacity onPress={handleBackToMain} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <Text style={styles.subHeaderTitle}>{title}</Text>
        <View style={styles.headerSpacer} />
      </View>
    );
  };

  // Helper render for Filter & Sort Controls Row
  const renderFilterSortRow = () => {
    return (
      <View style={styles.filterSortRow}>
        <TouchableOpacity style={styles.filterSortBtn} onPress={() => Alert.alert("Filter", "Filter options coming soon!")}>
          <Ionicons name="funnel-outline" size={16} color="#4B5563" />
          <Text style={styles.filterSortText}>Filter</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterSortBtn} onPress={() => Alert.alert("Sort", "Sort options coming soon!")}>
          <Ionicons name="swap-vertical-outline" size={16} color="#4B5563" />
          <Text style={styles.filterSortText}>Sort</Text>
          <Ionicons name="chevron-down" size={12} color="#9CA3AF" style={{ marginLeft: 2 }} />
        </TouchableOpacity>
      </View>
    );
  };

  // 2. BUYER DEMANDS SUB-VIEW
  const renderBuyerDemandsScreen = () => {
    const filtered = buyerDemands.filter(item => 
      item.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <View style={styles.subViewContainer}>
        {renderSubHeader("Buyer Demands")}
        {renderFilterSortRow()}

        <ScrollView contentContainerStyle={styles.subViewScrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.listContainer}>
            {filtered.map((item) => {
              return (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.demandDetailCard}
                  onPress={() => handleApplyAction(`Selling crops to buyer at ${item.location}`)}
                  activeOpacity={0.8}
                >
                  <View style={styles.demandCardLeft}>
                    <View style={[styles.cropThumbContainerBig, { backgroundColor: CROP_BG_COLORS[item.id] || '#F3F4F6' }]}>
                      <Image source={CROP_IMAGES[item.id]} style={styles.cropThumbBigImage} />
                    </View>
                    <View style={{ marginLeft: 8 }}>
                      <Text style={styles.cardCropName}>{item.cropName}</Text>
                      <Text style={styles.cardQtyValue}>{item.qtyNeeded}</Text>
                      <Text style={styles.cardDateValue}>Required by {item.requiredBy}</Text>
                      <Text style={styles.cardLocValue}>{item.location}, {item.state}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}

            {filtered.length === 0 && (
              <Text style={styles.noResultsText}>No buyer demands found matching your search.</Text>
            )}
          </View>
        </ScrollView>
      </View>
    );
  };

  // 3. VENDOR SUPPLIES SUB-VIEW
  const renderVendorSuppliesScreen = () => {
    const filtered = vendorSupplies.filter(item => 
      item.itemName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <View style={styles.subViewContainer}>
        {renderSubHeader("Vendor Supplies")}
        {renderFilterSortRow()}

        <ScrollView contentContainerStyle={styles.subViewScrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.productGrid}>
            {filtered.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.productCard}
                onPress={() => handleApplyAction(`Purchase of ${item.itemName}`)}
                activeOpacity={0.8}
              >
                <View style={styles.productImageContainer}>
                  {item.id === 'vs6' ? (
                    <View style={styles.dripIllustrationContainer}>
                      {/* Tube Loop / Coil */}
                      <View style={styles.dripCoilOuter}>
                        <View style={styles.dripCoilInner} />
                      </View>
                      {/* Connecting Tube arch */}
                      <View style={styles.dripConnectingTube} />
                      {/* White Jug/Canister */}
                      <View style={styles.dripJugBody}>
                        {/* Green brand logo/label */}
                        <View style={styles.dripJugLabel} />
                      </View>
                      <View style={styles.dripJugCap} />
                    </View>
                  ) : (
                    <Image source={VENDOR_IMAGES[item.id]} style={styles.productImage} />
                  )}
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.itemName}</Text>
                  <Text style={styles.productPrice}>{item.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          {filtered.length === 0 && (
            <Text style={styles.noResultsText}>No vendor items found matching your search.</Text>
          )}
        </ScrollView>
      </View>
    );
  };

  // 4. MACHINERY RENTAL SUB-VIEW
  const renderMachineryScreen = () => {
    const filtered = machineryRental.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <View style={styles.subViewContainer}>
        {renderSubHeader("Machinery Rental")}
        {renderFilterSortRow()}

        <ScrollView contentContainerStyle={styles.subViewScrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.productGrid}>
            {filtered.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.productCard}
                onPress={() => handleApplyAction(`Rental of ${item.name}`)}
                activeOpacity={0.8}
              >
                <View style={styles.productImageContainer}>
                  <Image source={MACHINERY_IMAGES[item.id]} style={styles.productImage} />
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productPrice}>{item.price}</Text>
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#F59E0B" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          
          {filtered.length > 0 && (
            <TouchableOpacity 
              style={styles.bottomCtaButton}
              onPress={() => Alert.alert("Machinery Rental", "Showing all listed machines in your region.")}
            >
              <Text style={styles.bottomCtaButtonText}>View All Machinery</Text>
            </TouchableOpacity>
          )}

          {filtered.length === 0 && (
            <Text style={styles.noResultsText}>No machinery found matching your search.</Text>
          )}
        </ScrollView>
      </View>
    );
  };

  // 5. INSURANCE SUB-VIEW
  const renderInsuranceScreen = () => {
    const filtered = insuranceProducts.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <View style={styles.subViewContainer}>
        {renderSubHeader("Insurance")}
        
        <ScrollView contentContainerStyle={styles.subViewScrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.listContainer}>
            {filtered.map((item) => (
              <View key={item.id} style={styles.insuranceCard}>
                <View style={[styles.insuranceIconContainer, { backgroundColor: item.bgColor }]}>
                  {item.id === 'ins1' && <MaterialCommunityIcons name="sprout" size={28} color={item.iconColor} />}
                  {item.id === 'ins2' && <MaterialCommunityIcons name="cow" size={28} color={item.iconColor} />}
                  {item.id === 'ins3' && <MaterialCommunityIcons name="medical-bag" size={28} color={item.iconColor} />}
                  {item.id === 'ins4' && <MaterialCommunityIcons name="sprout" size={28} color={item.iconColor} />}
                </View>
                <View style={styles.insuranceTextColumn}>
                  <Text style={styles.insuranceTitle}>{item.title}</Text>
                  <Text style={styles.insuranceDesc}>{item.desc}</Text>
                  <TouchableOpacity 
                    style={styles.insuranceApplyBtn} 
                    onPress={() => handleApplyAction(item.title)}
                  >
                    <Text style={styles.insuranceApplyText}>Apply Now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {filtered.length === 0 && (
              <Text style={styles.noResultsText}>No insurance plans found matching your search.</Text>
            )}
          </View>
        </ScrollView>
      </View>
    );
  };

  // 6. BANKS SUB-VIEW
  const renderBanksScreen = () => {
    const filtered = bankProducts.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <View style={styles.subViewContainer}>
        {renderSubHeader("Banks")}

        <ScrollView contentContainerStyle={styles.subViewScrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.listContainer}>
            {filtered.map((item) => (
              <View key={item.id} style={styles.serviceRowItem}>
                <View style={styles.serviceRowLeft}>
                  <View style={[styles.serviceIconContainer, { backgroundColor: item.bgColor }]}>
                    <Ionicons name={item.iconName} size={24} color={item.iconColor} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.serviceTitle}>{item.title}</Text>
                    <Text style={styles.serviceDesc}>{item.desc}</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  style={[
                    styles.serviceApplyBtn, 
                    item.actionText === 'View' ? { backgroundColor: '#F3F4F6' } : null
                  ]} 
                  onPress={() => handleApplyAction(item.title)}
                >
                  <Text style={[
                    styles.serviceApplyText,
                    item.actionText === 'View' ? { color: '#059669' } : null
                  ]}>
                    {item.actionText}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}

            {filtered.length === 0 && (
              <Text style={styles.noResultsText}>No banking products found matching your search.</Text>
            )}
          </View>
        </ScrollView>
      </View>
    );
  };

  // Screen Switcher Render
  return (
    <SafeAreaView style={styles.safeArea}>
      {currentScreen === 'main' && renderMainScreen()}
      {currentScreen === 'buyer_demands' && renderBuyerDemandsScreen()}
      {currentScreen === 'vendor_supplies' && renderVendorSuppliesScreen()}
      {currentScreen === 'machinery_rental' && renderMachineryScreen()}
      {currentScreen === 'insurance' && renderInsuranceScreen()}
      {currentScreen === 'banks' && renderBanksScreen()}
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
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.light.text,
    letterSpacing: -0.5,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEFEA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.light.primary,
    marginLeft: 3,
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
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.text,
  },
  gridSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  categoryGrid: {
    gap: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    width: (width - 40 - 24) / 3, // 3 items per row
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
    borderColor: '#EAEFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  categoryIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.light.text,
    textAlign: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.light.text,
  },
  viewAllText: {
    fontSize: 14,
    color: Colors.light.primary,
    fontWeight: '700',
  },
  demandsList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  demandListItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEFEA',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.01,
    shadowRadius: 6,
    elevation: 1,
  },
  demandItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cropThumbContainerSmall: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  cropThumbSmallImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    resizeMode: 'contain',
  },
  demandCropName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.text,
  },
  demandQty: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  demandDate: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 1,
  },
  demandItemRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  percentageBadge: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  percentageText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EF4444',
  },
  demandLocation: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.light.primary,
  },

  // --- Sub-View Styles ---
  subViewContainer: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  subHeader: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EAEFEA',
  },
  subHeaderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.light.text,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  filterSortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  filterSortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  filterSortText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  subViewScrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  listContainer: {
    gap: 12,
  },
  demandDetailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.2,
    borderColor: '#EAEFEA',
  },
  demandCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  cropThumbContainerBig: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  cropThumbBigImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
    resizeMode: 'contain',
  },
  cardCropName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  cardQtyValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 2,
  },
  cardDateValue: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  cardLocValue: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    paddingBottom: 20,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    width: (width - 40 - 16) / 2, // 2 columns, subtracting horizontal padding (20*2=40) and gap (16)
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    height: 240,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  productImageContainer: {
    width: '100%',
    height: 136,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  productInfo: {
    alignItems: 'flex-start',
    width: '100%',
    marginTop: 4,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  bottomCtaButton: {
    backgroundColor: '#4F46E5',
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  bottomCtaButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  serviceRowItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.2,
    borderColor: '#EAEFEA',
  },
  serviceRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 0.72,
  },
  serviceIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.light.text,
  },
  serviceDesc: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginTop: 2,
    lineHeight: 14,
  },
  serviceApplyBtn: {
    backgroundColor: Colors.light.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  serviceApplyText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  noResultsText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  },
  dripIllustrationContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dripCoilOuter: {
    position: 'absolute',
    left: 20,
    bottom: 22,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3.5,
    borderColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dripCoilInner: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2.5,
    borderColor: '#60A5FA',
  },
  dripConnectingTube: {
    position: 'absolute',
    left: 42,
    bottom: 48,
    width: 42,
    height: 38,
    borderTopLeftRadius: 40,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: '#3B82F6',
  },
  dripJugBody: {
    position: 'absolute',
    right: 22,
    bottom: 18,
    width: 32,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#9CA3AF',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dripJugLabel: {
    width: 20,
    height: 18,
    backgroundColor: '#10B981',
    borderRadius: 2,
  },
  dripJugCap: {
    position: 'absolute',
    right: 29,
    bottom: 78,
    width: 18,
    height: 6,
    backgroundColor: '#1E3A8A',
    borderRadius: 2,
  },
  insuranceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1.2,
    borderColor: '#EAEFEA',
    marginBottom: 4,
  },
  insuranceIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insuranceTextColumn: {
    flex: 1,
    alignItems: 'flex-start',
  },
  insuranceTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  insuranceDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    marginBottom: 8,
  },
  insuranceApplyBtn: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  insuranceApplyText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981',
  },
});
