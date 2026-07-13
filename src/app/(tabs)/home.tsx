import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  ImageBackground,
  Dimensions,
  Alert
} from 'react-native';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

// Load crop assets
const tomatoImage = require('../../../assets/images/tomato.png');
const paddyImage = require('../../../assets/images/paddy.png');
const ragiImage = require('../../../assets/images/ragi.png');
const paddySeedsImage = require('../../../assets/images/paddy_seeds.png');
const ureaImage = require('../../../assets/images/urea.png');
const dapImage = require('../../../assets/images/dap.png');
const tractorImg = require('../../../assets/images/tractor.png');
const harvesterImg = require('../../../assets/images/harvester.png');

interface Point {
  x: number;
  y: number;
}

const TrendLine = ({ points, color }: { points: Point[]; color: string }) => {
  const lines = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Angle in radians
    const angleRad = Math.atan2(dy, dx);
    const angleDeg = (angleRad * 180) / Math.PI;
    
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;
    
    lines.push(
      <View
        key={`line-${i}`}
        style={{
          position: 'absolute',
          left: midX - distance / 2,
          bottom: midY - 1,
          width: distance,
          height: 2,
          backgroundColor: color,
          transform: [{ rotate: `${angleDeg}deg` }],
        }}
      />
    );
  }
  
  return (
    <>
      {lines}
      {points.map((p, idx) => (
        <View
          key={`point-${idx}`}
          style={{
            position: 'absolute',
            left: p.x - 4,
            bottom: p.y - 4,
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: color,
            borderWidth: 1.5,
            borderColor: '#FFFFFF',
          }}
        />
      ))}
    </>
  );
};

export default function HomeScreen() {
  const { phoneNumber, userName, userRole, crops, villageStats } = useApp();
  const router = useRouter();

  // Bank Dashboard rendering
  if (userRole === 'Bank') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Bank Header */}
          <View style={styles.fpoHeader}>
            <View>
              <Text style={styles.bankDashboardTitle}>Bank Dashboard</Text>
              <Text style={styles.bankDashboardSubtitle}>Grameen Bank</Text>
            </View>
            <TouchableOpacity style={styles.bankNotifyBtn} onPress={() => Alert.alert("Notifications", "You have no new notifications.")}>
              <Ionicons name="notifications-outline" size={24} color="#0F766E" />
            </TouchableOpacity>
          </View>

          {/* Overview Grid Section */}
          <Text style={styles.fpoSectionTitle}>Overview</Text>
          <View style={styles.fpoOverviewGrid}>
            <View style={styles.fpoOverviewRow}>
              {/* Card 1: Total Customers */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#CCFBF1' }]}>
                  <Ionicons name="people" size={20} color="#0F766E" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Customers</Text>
                  <Text style={styles.fpoCardValue}>1,250</Text>
                </View>
              </View>

              {/* Card 2: Active Loans */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#CCFBF1' }]}>
                  <Ionicons name="document-text" size={20} color="#0F766E" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Active Loans</Text>
                  <Text style={styles.fpoCardValue}>980</Text>
                </View>
              </View>
            </View>

            <View style={[styles.fpoOverviewRow, { marginTop: 12 }]}>
              {/* Card 3: Disbursed */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#CCFBF1' }]}>
                  <Ionicons name="cash" size={20} color="#0F766E" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Disbursed (₹)</Text>
                  <Text style={styles.fpoCardValue}>12.5 Cr</Text>
                </View>
              </View>

              {/* Card 4: Pending Applications */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#CCFBF1' }]}>
                  <Ionicons name="time" size={20} color="#0F766E" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Pending Applications</Text>
                  <Text style={styles.fpoCardValue}>120</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Loan Applications Section */}
          <View style={styles.buyerDemandsHeader}>
            <Text style={styles.fpoSectionTitle}>Loan Applications</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/loans')}>
              <Text style={styles.bankSeeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buyerDemandsContainer}>
            {/* Card 1: Ramesh Kumar */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/loans')}>
              <View style={[styles.bankUserAvatar, { backgroundColor: '#E0F2FE' }]}>
                <Text style={[styles.bankAvatarTextCol, { color: '#0369A1' }]}>RK</Text>
              </View>
              <View style={styles.bankClaimInfo}>
                <View style={styles.bankClaimTop}>
                  <Text style={styles.bankHolderTitle}>Ramesh Kumar</Text>
                  <View style={[styles.bankStatusBadge, { backgroundColor: '#FEF3C7' }]}>
                    <Text style={[styles.bankStatusText, { color: '#D97706' }]}>Pending</Text>
                  </View>
                </View>
                <View style={styles.bankClaimBottom}>
                  <Text style={styles.bankPolicyType}>KCC Loan</Text>
                  <Text style={styles.bankClaimAmount}>₹1,50,000</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Card 2: Suresh Babu */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/loans')}>
              <View style={[styles.bankUserAvatar, { backgroundColor: '#E6F4F1' }]}>
                <Text style={[styles.bankAvatarTextCol, { color: '#0F766E' }]}>SB</Text>
              </View>
              <View style={styles.bankClaimInfo}>
                <View style={styles.bankClaimTop}>
                  <Text style={styles.bankHolderTitle}>Suresh Babu</Text>
                  <View style={[styles.bankStatusBadge, { backgroundColor: '#D1FAE5' }]}>
                    <Text style={[styles.bankStatusText, { color: '#059669' }]}>Approved</Text>
                  </View>
                </View>
                <View style={styles.bankClaimBottom}>
                  <Text style={styles.bankPolicyType}>Equipment Loan</Text>
                  <Text style={styles.bankClaimAmount}>₹2,50,000</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Card 3: Lakshmi Devi */}
            <TouchableOpacity style={[styles.buyerDemandRow, { borderBottomWidth: 0 }]} onPress={() => router.push('/(tabs)/loans')}>
              <View style={[styles.bankUserAvatar, { backgroundColor: '#E0F2FE' }]}>
                <Text style={[styles.bankAvatarTextCol, { color: '#0369A1' }]}>LD</Text>
              </View>
              <View style={styles.bankClaimInfo}>
                <View style={styles.bankClaimTop}>
                  <Text style={styles.bankHolderTitle}>Lakshmi Devi</Text>
                  <View style={[styles.bankStatusBadge, { backgroundColor: '#FEF3C7' }]}>
                    <Text style={[styles.bankStatusText, { color: '#D97706' }]}>Pending</Text>
                  </View>
                </View>
                <View style={styles.bankClaimBottom}>
                  <Text style={styles.bankPolicyType}>Agriculture Loan</Text>
                  <Text style={styles.bankClaimAmount}>₹1,00,000</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Insurance Dashboard rendering
  if (userRole === 'Insurance') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Insurance Header */}
          <View style={styles.fpoHeader}>
            <View>
              <Text style={styles.insuranceDashboardTitle}>Insurance Dashboard</Text>
              <Text style={styles.insuranceDashboardSubtitle}>Bharat Insurance</Text>
            </View>
            <TouchableOpacity style={styles.insuranceNotifyBtn} onPress={() => Alert.alert("Notifications", "You have no new notifications.")}>
              <Ionicons name="notifications-outline" size={24} color="#E11D48" />
            </TouchableOpacity>
          </View>

          {/* Overview Grid Section */}
          <Text style={styles.fpoSectionTitle}>Overview</Text>
          <View style={styles.fpoOverviewGrid}>
            <View style={styles.fpoOverviewRow}>
              {/* Card 1: Total Policies */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FFE4E6' }]}>
                  <Ionicons name="document-text" size={20} color="#E11D48" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Policies</Text>
                  <Text style={styles.fpoCardValue}>2,350</Text>
                </View>
              </View>

              {/* Card 2: Active Policies */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FFE4E6' }]}>
                  <Ionicons name="shield-checkmark" size={20} color="#E11D48" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Active Policies</Text>
                  <Text style={styles.fpoCardValue}>1,890</Text>
                </View>
              </View>
            </View>

            <View style={[styles.fpoOverviewRow, { marginTop: 12 }]}>
              {/* Card 3: Total Claims */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FFE4E6' }]}>
                  <Ionicons name="alert-circle" size={20} color="#E11D48" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Claims</Text>
                  <Text style={styles.fpoCardValue}>320</Text>
                </View>
              </View>

              {/* Card 4: Claims Settled */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FFE4E6' }]}>
                  <Ionicons name="checkmark-circle" size={20} color="#E11D48" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Claims Settled</Text>
                  <Text style={styles.fpoCardValue}>280</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Recent Claims Section */}
          <View style={styles.buyerDemandsHeader}>
            <Text style={styles.fpoSectionTitle}>Recent Claims</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/claims')}>
              <Text style={styles.insuranceSeeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buyerDemandsContainer}>
            {/* Card 1: Ramesh Kumar */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/claims')}>
              <View style={[styles.insuranceUserAvatar, { backgroundColor: '#EFF6FF' }]}>
                <Text style={[styles.insuranceAvatarTextCol, { color: '#2563EB' }]}>RK</Text>
              </View>
              <View style={styles.insuranceClaimInfo}>
                <View style={styles.insuranceClaimTop}>
                  <Text style={styles.insuranceHolderTitle}>Ramesh Kumar</Text>
                  <View style={[styles.insuranceStatusBadge, { backgroundColor: '#D1FAE5' }]}>
                    <Text style={[styles.insuranceStatusText, { color: '#059669' }]}>Approved</Text>
                  </View>
                </View>
                <View style={styles.insuranceClaimBottom}>
                  <Text style={styles.insurancePolicyType}>Crop Insurance</Text>
                  <Text style={styles.insuranceClaimAmount}>₹24,650</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Card 2: Suresh Babu */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/claims')}>
              <View style={[styles.insuranceUserAvatar, { backgroundColor: '#ECFDF5' }]}>
                <Text style={[styles.insuranceAvatarTextCol, { color: '#059669' }]}>SB</Text>
              </View>
              <View style={styles.insuranceClaimInfo}>
                <View style={styles.insuranceClaimTop}>
                  <Text style={styles.insuranceHolderTitle}>Suresh Babu</Text>
                  <View style={[styles.insuranceStatusBadge, { backgroundColor: '#D1FAE5' }]}>
                    <Text style={[styles.insuranceStatusText, { color: '#059669' }]}>Approved</Text>
                  </View>
                </View>
                <View style={styles.insuranceClaimBottom}>
                  <Text style={styles.insurancePolicyType}>Livestock Insurance</Text>
                  <Text style={styles.insuranceClaimAmount}>₹18,300</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Card 3: Lakshmi Devi */}
            <TouchableOpacity style={[styles.buyerDemandRow, { borderBottomWidth: 0 }]} onPress={() => router.push('/(tabs)/claims')}>
              <View style={[styles.insuranceUserAvatar, { backgroundColor: '#FFFBEB' }]}>
                <Text style={[styles.insuranceAvatarTextCol, { color: '#D97706' }]}>LD</Text>
              </View>
              <View style={styles.insuranceClaimInfo}>
                <View style={styles.insuranceClaimTop}>
                  <Text style={styles.insuranceHolderTitle}>Lakshmi Devi</Text>
                  <View style={[styles.insuranceStatusBadge, { backgroundColor: '#FEF3C7' }]}>
                    <Text style={[styles.insuranceStatusText, { color: '#D97706' }]}>Pending</Text>
                  </View>
                </View>
                <View style={styles.insuranceClaimBottom}>
                  <Text style={styles.insurancePolicyType}>Crop Insurance</Text>
                  <Text style={styles.insuranceClaimAmount}>₹21,000</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Machinery Owner Dashboard rendering
  if (userRole === 'Machinery') {
    return (
      <SafeAreaView style={styles.safeArea}>
        {/* Machinery Header */}
        <View style={styles.machineryHeader}>
          <View style={styles.machineryHeaderLeft}>
            <View style={styles.machineryAvatar}>
              <Text style={styles.machineryAvatarText}>KS</Text>
            </View>
            <View>
              <Text style={styles.machineryWelcome}>Welcome, K. Siva Reddy</Text>
              <Text style={styles.machinerySubTitle}>Owner, Nalgonda CHC</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.machineryNotifyBtn} onPress={() => Alert.alert("Notifications", "You have 3 pending alerts.")}>
            <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
            <View style={styles.machineryNotifyBadge} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Earnings Card */}
          <View style={styles.earningsCard}>
            <Text style={styles.earningsLabel}>Today's Earnings: </Text>
            <Text style={styles.earningsValue}>₹18,950</Text>
            <Ionicons name="trending-up" size={20} color="#10B981" style={{ marginLeft: 6 }} />
          </View>

          {/* Overview Grid Section */}
          <View style={styles.fpoOverviewGrid}>
            <View style={styles.fpoOverviewRow}>
              {/* Card 1: Total Assets */}
              <View style={styles.fpoOverviewCard}>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Assets: 14</Text>
                  <Text style={{ fontSize: 11, color: '#6B7280', fontWeight: '600', marginTop: 4 }}>
                    Tractors, Harvesters
                  </Text>
                </View>
                {/* 85% Circle progress */}
                <View style={styles.progressRing}>
                  <Text style={styles.progressText}>85%</Text>
                </View>
              </View>

              {/* Card 2: Deployed Now */}
              <View style={styles.fpoOverviewCard}>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Deployed Now: 12</Text>
                  <Text style={{ fontSize: 11, color: '#6B7280', fontWeight: '600', marginTop: 4 }}>
                    Machines currently on fields
                  </Text>
                </View>
              </View>
            </View>

            <View style={[styles.fpoOverviewRow, { marginTop: 12 }]}>
              {/* Card 3: Idle Assets */}
              <View style={styles.fpoOverviewCard}>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Idle Assets: 1</Text>
                  <Text style={{ fontSize: 11, color: '#6B7280', fontWeight: '600', marginTop: 4 }}>
                    Available for rent
                  </Text>
                </View>
                <View style={[styles.legendDot, { backgroundColor: '#F59E0B', width: 10, height: 10 }]} />
              </View>

              {/* Card 4: In Maintenance */}
              <View style={styles.fpoOverviewCard}>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>In Maintenance: 1</Text>
                  <Text style={{ fontSize: 11, color: '#6B7280', fontWeight: '600', marginTop: 4 }}>
                    Service icon
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View style={[styles.legendDot, { backgroundColor: '#EF4444', width: 10, height: 10 }]} />
                  <Ionicons name="construct" size={16} color="#EF4444" />
                </View>
              </View>
            </View>
          </View>

          {/* Action Buttons Row */}
          <View style={styles.machineryActionsRow}>
            {/* Button 1: Add New Machine */}
            <TouchableOpacity style={styles.machineryActionBtn} onPress={() => Alert.alert("Add Machine", "Add machinery form.")}>
              <View style={styles.machineryActionIconCircle}>
                <Ionicons name="add" size={20} color="#064E3B" />
              </View>
              <Text style={styles.machineryActionText}>Add New Machine</Text>
            </TouchableOpacity>

            {/* Button 2: Manage Drivers */}
            <TouchableOpacity style={styles.machineryActionBtn} onPress={() => Alert.alert("Manage Drivers", "Driver database management.")}>
              <View style={styles.machineryActionIconCircle}>
                <Ionicons name="people" size={20} color="#064E3B" />
              </View>
              <Text style={styles.machineryActionText}>Manage Drivers</Text>
            </TouchableOpacity>

            {/* Button 3: Track Fleet */}
            <TouchableOpacity style={styles.machineryActionBtn} onPress={() => Alert.alert("Track Fleet", "Live GPS tracking map.")}>
              <View style={styles.machineryActionIconCircle}>
                <Ionicons name="navigate" size={20} color="#064E3B" />
              </View>
              <Text style={styles.machineryActionText}>Track Fleet</Text>
            </TouchableOpacity>
          </View>

          {/* Pending Booking Requests Section */}
          <View style={styles.machinerySectionHeader}>
            <Text style={styles.fpoSectionTitle}>Pending Booking Requests</Text>
            <View style={styles.machineryBadgeRed}>
              <Text style={styles.machineryBadgeRedText}>3</Text>
            </View>
          </View>

          <View style={styles.machineryRequestsContainer}>
            {/* Request 1 */}
            <View style={styles.machineryRequestRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.machineryFarmerName}>Farmer: M. Reddy | Farm: 12 acres</Text>
                <Text style={styles.machineryRequestSub}>Rice | Dist: 8km | Crop: Kharif</Text>
              </View>
              <View style={styles.machineryRequestBtns}>
                <TouchableOpacity style={styles.machineryApproveBtn} onPress={() => Alert.alert("Booking Approved", "Booking approved.")}>
                  <Text style={styles.machineryApproveText}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.machineryDetailsBtn} onPress={() => Alert.alert("Booking Details", "Booking details modal.")}>
                  <Text style={styles.machineryDetailsText}>Details</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Request 2 */}
            <View style={styles.machineryRequestRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.machineryFarmerName}>Farmer: L. Devi | Farm: 18 acres</Text>
                <Text style={styles.machineryRequestSub}>Cotton | Dist: 15km</Text>
              </View>
              <View style={styles.machineryRequestBtns}>
                <TouchableOpacity style={styles.machineryApproveBtn} onPress={() => Alert.alert("Booking Approved", "Booking approved.")}>
                  <Text style={styles.machineryApproveText}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.machineryDetailsBtn} onPress={() => Alert.alert("Booking Details", "Booking details modal.")}>
                  <Text style={styles.machineryDetailsText}>Details</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Request 3 */}
            <View style={[styles.machineryRequestRow, { borderBottomWidth: 0, paddingBottom: 4 }]}>
              <Text style={[styles.machineryFarmerName, { color: '#4B5563', fontWeight: '700' }]}>
                Tractor rental for plowing (Mahindra 575 DI)
              </Text>
            </View>
          </View>

          {/* Live Fleet Status Section */}
          <Text style={[styles.fpoSectionTitle, { marginTop: 12 }]}>Live Fleet Status</Text>
          <View style={{ gap: 12, marginBottom: 80 }}>
            {/* Status 1 */}
            <View style={styles.fleetCard}>
              {/* Mini Map representation */}
              <View style={styles.miniMap}>
                <Ionicons name="location" size={24} color="#EF4444" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.fleetBookingNo}>Booking #4921</Text>
                <Text style={styles.fleetMachineName}>John Deere Harvester</Text>
                <Text style={styles.fleetFarmer}>Farmer G. Rao</Text>
              </View>
              <View style={styles.fleetRight}>
                <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                  <Ionicons name="battery-full" size={18} color="#10B981" />
                  <MaterialCommunityIcons name="gas-station" size={18} color="#D97706" />
                </View>
                <Text style={styles.fleetStatusText}>Harvesting</Text>
              </View>
            </View>

            {/* Status 2 */}
            <View style={styles.fleetCard}>
              {/* Mini Map representation */}
              <View style={styles.miniMap}>
                <Ionicons name="location" size={24} color="#EF4444" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.fleetBookingNo}>Booking #4922</Text>
                <Text style={styles.fleetMachineName}>Mahindra 575 DI</Text>
                <Text style={styles.fleetFarmer}>Farmer R. Patel</Text>
              </View>
              <View style={styles.fleetRight}>
                <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                  <Ionicons name="battery-full" size={18} color="#10B981" />
                  <MaterialCommunityIcons name="gas-station" size={18} color="#D97706" />
                </View>
                <Text style={[styles.fleetStatusText, { color: '#2563EB' }]}>Plowing</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Floating Action Button */}
        <TouchableOpacity style={styles.machineryFAB} onPress={() => Alert.alert("Add Listing", "Add a new machinery listing for rent.")}>
          <Ionicons name="add" size={22} color="#FFFFFF" />
          <Text style={styles.machineryFABText}>Add Listing</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }



  // Gov. Officer Dashboard rendering
  if (userRole === 'Gov. Officer') {
    const plotWidth = width - 84;
    const plotHeight = 150;
    
    const xCoords = [20, 20 + (plotWidth - 40) * 0.25, 20 + (plotWidth - 40) * 0.5, 20 + (plotWidth - 40) * 0.75, plotWidth - 20];
    
    const paddyPoints = [10, 26, 20, 27, 32].map((v, i) => ({ x: xCoords[i], y: (v / 40) * plotHeight }));
    const ragiPoints = [4, 8, 10, 8, 11].map((v, i) => ({ x: xCoords[i], y: (v / 40) * plotHeight }));
    const maizePoints = [9, 15, 9, 19, 22].map((v, i) => ({ x: xCoords[i], y: (v / 40) * plotHeight }));

    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Government Header */}
          <View style={styles.fpoHeader}>
            <View>
              <Text style={styles.govTitle}>Government Dashboard</Text>
              <Text style={styles.govSubtitle}>Agriculture Dept.</Text>
            </View>
            <TouchableOpacity style={styles.govNotifyBtn} onPress={() => Alert.alert("Notifications", "You have no new notifications.")}>
              <Ionicons name="notifications-outline" size={24} color="#10B981" />
            </TouchableOpacity>
          </View>

          {/* Overview Grid Section */}
          <Text style={styles.fpoSectionTitle}>Overview</Text>
          <View style={styles.fpoOverviewGrid}>
            <View style={styles.fpoOverviewRow}>
              {/* Card 1: Total Farmers */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name="people" size={20} color="#10B981" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Farmers</Text>
                  <Text style={styles.fpoCardValue}>25,430</Text>
                </View>
              </View>

              {/* Card 2: Total Villages */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name="location" size={20} color="#10B981" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Villages</Text>
                  <Text style={styles.fpoCardValue}>324</Text>
                </View>
              </View>
            </View>

            <View style={[styles.fpoOverviewRow, { marginTop: 12 }]}>
              {/* Card 3: Total Area */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name="trending-up" size={20} color="#10B981" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Area (Acres)</Text>
                  <Text style={styles.fpoCardValue}>45,230</Text>
                </View>
              </View>

              {/* Card 4: Active Schemes */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name="shield-checkmark" size={20} color="#10B981" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Active Schemes</Text>
                  <Text style={styles.fpoCardValue}>12</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Crop Trend Chart Section */}
          <View style={styles.fpoChartHeader}>
            <Text style={styles.fpoSectionTitle}>Crop Trend</Text>
            <TouchableOpacity style={styles.fpoSeasonDropdown} onPress={() => Alert.alert("Season Select", "Showing trends for This Season.")}>
              <Text style={styles.fpoSeasonText}>This Season</Text>
              <Ionicons name="chevron-down" size={14} color="#6B7280" style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>

          <View style={styles.fpoChartCard}>
            {/* Chart Legend */}
            <View style={styles.govLegendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#3B82F6' }]} />
                <Text style={styles.legendText}>Paddy</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#F59E0B' }]} />
                <Text style={styles.legendText}>Ragi</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#10B981' }]} />
                <Text style={styles.legendText}>Maize</Text>
              </View>
            </View>

            <View style={styles.chartContainer}>
              {/* Y Axis Labels */}
              <View style={styles.yAxisContainer}>
                <Text style={styles.yAxisLabel}>40</Text>
                <Text style={styles.yAxisLabel}>30</Text>
                <Text style={styles.yAxisLabel}>20</Text>
                <Text style={styles.yAxisLabel}>10</Text>
                <Text style={styles.yAxisLabel}>0</Text>
              </View>

              {/* Plot Area */}
              <View style={[styles.plotArea, { height: plotHeight }]}>
                {/* Horizontal Grid lines */}
                <View style={[styles.gridLine, { bottom: '0%' }]} />
                <View style={[styles.gridLine, { bottom: '25%' }]} />
                <View style={[styles.gridLine, { bottom: '50%' }]} />
                <View style={[styles.gridLine, { bottom: '75%' }]} />
                <View style={[styles.gridLine, { bottom: '100%' }]} />

                {/* Trend Lines */}
                <TrendLine points={paddyPoints} color="#3B82F6" />
                <TrendLine points={ragiPoints} color="#F59E0B" />
                <TrendLine points={maizePoints} color="#10B981" />
              </View>
            </View>

            {/* X Axis Labels */}
            <View style={[styles.xAxisContainer, { marginLeft: 32 }]}>
              <Text style={styles.xAxisLabel}>May</Text>
              <Text style={styles.xAxisLabel}>Jun</Text>
              <Text style={styles.xAxisLabel}>Jul</Text>
              <Text style={styles.xAxisLabel}>Aug</Text>
              <Text style={styles.xAxisLabel}>Sep</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }



  // Vendor Dashboard rendering
  if (userRole === 'Vendor') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Vendor Header */}
          <View style={styles.fpoHeader}>
            <View>
              <Text style={styles.vendorTitle}>Vendor Dashboard</Text>
              <Text style={styles.vendorSubtitle}>Krishi Seeds & Agro</Text>
            </View>
            <TouchableOpacity style={styles.vendorNotifyBtn} onPress={() => Alert.alert("Notifications", "You have no new notifications.")}>
              <Ionicons name="notifications-outline" size={24} color="#4F46E5" />
            </TouchableOpacity>
          </View>

          {/* Overview Grid Section */}
          <Text style={styles.fpoSectionTitle}>Overview</Text>
          <View style={styles.fpoOverviewGrid}>
            <View style={styles.fpoOverviewRow}>
              {/* Card 1: Total Products */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#EEF2FF' }]}>
                  <Ionicons name="grid" size={20} color="#4F46E5" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Products</Text>
                  <Text style={styles.fpoCardValue}>25</Text>
                </View>
              </View>

              {/* Card 2: Total Orders */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#EEF2FF' }]}>
                  <Ionicons name="clipboard" size={20} color="#4F46E5" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Orders</Text>
                  <Text style={styles.fpoCardValue}>18</Text>
                </View>
              </View>
            </View>

            <View style={[styles.fpoOverviewRow, { marginTop: 12 }]}>
              {/* Card 3: Total Sales */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#EEF2FF' }]}>
                  <Ionicons name="cash" size={20} color="#4F46E5" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Sales (₹)</Text>
                  <Text style={styles.fpoCardValue}>1,24,500</Text>
                </View>
              </View>

              {/* Card 4: Pending Orders */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#EEF2FF' }]}>
                  <Ionicons name="time" size={20} color="#4F46E5" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Pending Orders</Text>
                  <Text style={styles.fpoCardValue}>6</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Top Products Section */}
          <View style={styles.buyerDemandsHeader}>
            <Text style={styles.fpoSectionTitle}>Top Products</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/products')}>
              <Text style={styles.vendorSeeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buyerDemandsContainer}>
            {/* Card 1: Paddy Seeds */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/products')}>
              <View style={styles.vendorProductImgContainer}>
                <Image source={paddySeedsImage} style={styles.vendorProductImg} />
              </View>
              <View style={styles.vendorProductInfo}>
                <View style={styles.vendorProductTop}>
                  <Text style={styles.vendorProductName}>Paddy Seeds</Text>
                  <Text style={[styles.vendorStockStatus, { color: '#059669' }]}>In Stock</Text>
                </View>
                <Text style={styles.vendorProductPrice}>₹950 / kg</Text>
              </View>
            </TouchableOpacity>

            {/* Card 2: Urea */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/products')}>
              <View style={styles.vendorProductImgContainer}>
                <Image source={ureaImage} style={styles.vendorProductImg} />
              </View>
              <View style={styles.vendorProductInfo}>
                <View style={styles.vendorProductTop}>
                  <Text style={styles.vendorProductName}>Urea Fertilizer</Text>
                  <Text style={[styles.vendorStockStatus, { color: '#059669' }]}>In Stock</Text>
                </View>
                <Text style={styles.vendorProductPrice}>₹266 / bag</Text>
              </View>
            </TouchableOpacity>

            {/* Card 3: DAP */}
            <TouchableOpacity style={[styles.buyerDemandRow, { borderBottomWidth: 0 }]} onPress={() => router.push('/(tabs)/products')}>
              <View style={styles.vendorProductImgContainer}>
                <Image source={dapImage} style={styles.vendorProductImg} />
              </View>
              <View style={styles.vendorProductInfo}>
                <View style={styles.vendorProductTop}>
                  <Text style={styles.vendorProductName}>DAP Fertilizer</Text>
                  <Text style={[styles.vendorStockStatus, { color: '#D97706' }]}>Low Stock</Text>
                </View>
                <Text style={styles.vendorProductPrice}>₹1,350 / bag</Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Buyer Dashboard rendering
  if (userRole === 'Buyer') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Buyer Header */}
          <View style={styles.fpoHeader}>
            <View>
              <Text style={styles.buyerTitle}>Buyer Dashboard</Text>
              <Text style={styles.buyerSubtitle}>Agro Foods Pvt. Ltd.</Text>
            </View>
            <TouchableOpacity style={styles.buyerNotifyBtn} onPress={() => Alert.alert("Notifications", "You have no new notifications.")}>
              <Ionicons name="notifications-outline" size={24} color="#D97706" />
            </TouchableOpacity>
          </View>

          {/* Overview Grid Section */}
          <Text style={styles.fpoSectionTitle}>Overview</Text>
          <View style={styles.fpoOverviewGrid}>
            <View style={styles.fpoOverviewRow}>
              {/* Card 1: Total Demands */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="document-text" size={20} color="#D97706" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Demands</Text>
                  <Text style={styles.fpoCardValue}>8</Text>
                </View>
              </View>

              {/* Card 2: Active Orders */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="cube" size={20} color="#D97706" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Active Orders</Text>
                  <Text style={styles.fpoCardValue}>5</Text>
                </View>
              </View>
            </View>

            <View style={[styles.fpoOverviewRow, { marginTop: 12 }]}>
              {/* Card 3: Total Quantity */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="leaf" size={20} color="#D97706" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Quantity (MT)</Text>
                  <Text style={styles.fpoCardValue}>125.50</Text>
                </View>
              </View>

              {/* Card 4: Reserved */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="archive" size={20} color="#D97706" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Reserved (MT)</Text>
                  <Text style={styles.fpoCardValue}>60.30</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Recent Demands Section */}
          <View style={styles.buyerDemandsHeader}>
            <Text style={styles.fpoSectionTitle}>Recent Demands</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/demands')}>
              <Text style={styles.buyerSeeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buyerDemandsContainer}>
            {/* Card 1: Tomato */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/demands')}>
              <View style={[styles.buyerCropCircle, { backgroundColor: '#FEF2F2' }]}>
                <Image source={tomatoImage} style={styles.buyerCropImg} />
              </View>
              <View style={styles.buyerDemandInfo}>
                <View style={styles.buyerDemandTop}>
                  <Text style={styles.buyerCropName}>Tomato</Text>
                  <Text style={styles.buyerDemandLoc}>Rampura, Mandya</Text>
                </View>
                <Text style={styles.buyerDemandQty}>10,000 kg</Text>
                <Text style={styles.buyerDemandDate}>By 20 Jun 2024</Text>
              </View>
            </TouchableOpacity>

            {/* Card 2: Paddy */}
            <TouchableOpacity style={styles.buyerDemandRow} onPress={() => router.push('/(tabs)/demands')}>
              <View style={[styles.buyerCropCircle, { backgroundColor: '#FEFCE8' }]}>
                <Image source={paddyImage} style={styles.buyerCropImg} />
              </View>
              <View style={styles.buyerDemandInfo}>
                <View style={styles.buyerDemandTop}>
                  <Text style={styles.buyerCropName}>Paddy</Text>
                  <Text style={styles.buyerDemandLoc}>Mandya, Karnataka</Text>
                </View>
                <Text style={styles.buyerDemandQty}>50,000 kg</Text>
                <Text style={styles.buyerDemandDate}>By 25 Jun 2024</Text>
              </View>
            </TouchableOpacity>

            {/* Card 3: Ragi */}
            <TouchableOpacity style={[styles.buyerDemandRow, { borderBottomWidth: 0 }]} onPress={() => router.push('/(tabs)/demands')}>
              <View style={[styles.buyerCropCircle, { backgroundColor: '#FAF5F0' }]}>
                <Image source={ragiImage} style={styles.buyerCropImg} />
              </View>
              <View style={styles.buyerDemandInfo}>
                <View style={styles.buyerDemandTop}>
                  <Text style={styles.buyerCropName}>Ragi</Text>
                  <Text style={styles.buyerDemandLoc}>Mandya, Karnataka</Text>
                </View>
                <Text style={styles.buyerDemandQty}>5,000 kg</Text>
                <Text style={styles.buyerDemandDate}>By 16 Jun 2024</Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // FPO Dashboard rendering
  if (userRole === 'FPO Admin') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* FPO Header */}
          <View style={styles.fpoHeader}>
            <View>
              <Text style={styles.fpoTitle}>FPO Dashboard</Text>
              <Text style={styles.fpoSubtitle}>Sahakar FPO</Text>
            </View>
            <TouchableOpacity style={styles.fpoNotifyBtn} onPress={() => Alert.alert("Notifications", "You have no new notifications.")}>
              <Ionicons name="notifications-outline" size={24} color="#1F2937" />
            </TouchableOpacity>
          </View>

          {/* Overview Grid Section */}
          <Text style={styles.fpoSectionTitle}>Overview</Text>
          <View style={styles.fpoOverviewGrid}>
            <View style={styles.fpoOverviewRow}>
              {/* Card 1: Total Farmers */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name="people" size={20} color="#10B981" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Farmers</Text>
                  <Text style={styles.fpoCardValue}>532</Text>
                </View>
              </View>

              {/* Card 2: Total Villages */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#EFF6FF' }]}>
                  <Ionicons name="business" size={20} color="#3B82F6" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Villages</Text>
                  <Text style={styles.fpoCardValue}>12</Text>
                </View>
              </View>
            </View>

            <View style={[styles.fpoOverviewRow, { marginTop: 12 }]}>
              {/* Card 3: Total Area */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#ECFDF5' }]}>
                  <Ionicons name="trending-up" size={20} color="#10B981" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Total Area (Acres)</Text>
                  <Text style={styles.fpoCardValue}>1,245</Text>
                </View>
              </View>

              {/* Card 4: Planned Production */}
              <View style={styles.fpoOverviewCard}>
                <View style={[styles.fpoCardIconBg, { backgroundColor: '#EFF6FF' }]}>
                  <Ionicons name="analytics" size={20} color="#3B82F6" />
                </View>
                <View style={styles.fpoCardTextContent}>
                  <Text style={styles.fpoCardLabel}>Planned Production (MT)</Text>
                  <Text style={styles.fpoCardValue}>3,820</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Crop Overview Chart Section */}
          <View style={styles.fpoChartHeader}>
            <Text style={styles.fpoSectionTitle}>Crop Overview</Text>
            <TouchableOpacity style={styles.fpoSeasonDropdown} onPress={() => Alert.alert("Season Select", "Showing plans for This Season.")}>
              <Text style={styles.fpoSeasonText}>This Season</Text>
              <Ionicons name="chevron-down" size={14} color="#6B7280" style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>

          <View style={styles.fpoChartCard}>
            <View style={styles.chartContainer}>
              {/* Y Axis Labels */}
              <View style={styles.yAxisContainer}>
                <Text style={styles.yAxisLabel}>200</Text>
                <Text style={styles.yAxisLabel}>150</Text>
                <Text style={styles.yAxisLabel}>100</Text>
                <Text style={styles.yAxisLabel}>50</Text>
                <Text style={styles.yAxisLabel}>0</Text>
              </View>

              {/* Plot Area */}
              <View style={styles.plotArea}>
                {/* Horizontal Grid lines */}
                <View style={[styles.gridLine, { bottom: '0%' }]} />
                <View style={[styles.gridLine, { bottom: '25%' }]} />
                <View style={[styles.gridLine, { bottom: '50%' }]} />
                <View style={[styles.gridLine, { bottom: '75%' }]} />
                <View style={[styles.gridLine, { bottom: '100%' }]} />

                {/* Bars */}
                <View style={styles.barsContainer}>
                  {/* Paddy */}
                  <View style={styles.barItemCol}>
                    <View style={[styles.barShape, { height: '85%', backgroundColor: '#3B82F6' }]} />
                    <Text style={styles.barLabel}>Paddy</Text>
                  </View>
                  {/* Ragi */}
                  <View style={styles.barItemCol}>
                    <View style={[styles.barShape, { height: '65%', backgroundColor: '#4F46E5' }]} />
                    <Text style={styles.barLabel}>Ragi</Text>
                  </View>
                  {/* Tomato */}
                  <View style={styles.barItemCol}>
                    <View style={[styles.barShape, { height: '40%', backgroundColor: '#EF4444' }]} />
                    <Text style={styles.barLabel}>Tomato</Text>
                  </View>
                  {/* Maize */}
                  <View style={styles.barItemCol}>
                    <View style={[styles.barShape, { height: '30%', backgroundColor: '#10B981' }]} />
                    <Text style={styles.barLabel}>Maize</Text>
                  </View>
                  {/* Others */}
                  <View style={styles.barItemCol}>
                    <View style={[styles.barShape, { height: '18%', backgroundColor: '#059669' }]} />
                    <Text style={styles.barLabel}>Others</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Get active crop plans count
  const activeCropsCount = crops.filter(c => c.status !== 'Harvested').length;
  // Calculate user total area
  const userTotalArea = crops.reduce((sum, c) => sum + c.landArea, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Hello {userName || 'Farmer'} 👋</Text>
            <Text style={styles.phoneText}>+91 {phoneNumber || '9999999999'}</Text>
          </View>
          <TouchableOpacity style={styles.profileBadge} onPress={() => router.push('/(tabs)/profile')}>
            <Ionicons name="person" size={20} color={Colors.light.primary} />
          </TouchableOpacity>
        </View>

        {/* Weather Card */}
        <View style={styles.weatherCard}>
          <View style={styles.weatherInfo}>
            <Text style={styles.weatherTemp}>32°C</Text>
            <Text style={styles.weatherCondition}>Partly Cloudy</Text>
            <Text style={styles.weatherLocation}>Nashik Rural, Maharashtra</Text>
          </View>
          <View style={styles.weatherIconContainer}>
            <Ionicons name="partly-sunny" size={56} color="#FFD166" />
            <Text style={styles.weatherHumid}>Hum: 62% | Wind: 12 km/h</Text>
          </View>
        </View>

        {/* Quick Stats Grid */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: '#E8F2ED' }]}>
              <Ionicons name="leaf" size={24} color={Colors.light.primary} />
            </View>
            <Text style={styles.statVal}>{userTotalArea} ac</Text>
            <Text style={styles.statLabel}>My Land Area</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: '#FFF5F4' }]}>
              <Ionicons name="time" size={24} color={Colors.light.accent} />
            </View>
            <Text style={styles.statVal}>{activeCropsCount}</Text>
            <Text style={styles.statLabel}>Active Crop Plans</Text>
          </View>
        </View>

        {/* Short-cut Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.actionItem}
            onPress={() => router.push('/new-crop-plan')}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: '#E0F2FE' }]}>
              <Ionicons name="add-circle" size={26} color="#0284C7" />
            </View>
            <Text style={styles.actionText}>Add Crop Plan</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionItem}
            onPress={() => router.push('/(tabs)/market')}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="cart" size={26} color="#D97706" />
            </View>
            <Text style={styles.actionText}>Marketplace</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionItem}
            onPress={() => router.push('/(tabs)/crops')}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: '#F3E8FF' }]}>
              <Ionicons name="bar-chart" size={26} color="#7C3AED" />
            </View>
            <Text style={styles.actionText}>Crop Advisory</Text>
          </TouchableOpacity>
        </View>

        {/* Advisory Alert Banner */}
        <View style={styles.advisoryBanner}>
          <View style={styles.advisoryHeader}>
            <Ionicons name="alert-circle" size={20} color={Colors.light.accent} />
            <Text style={styles.advisoryTitle}>Critical Community Advisory</Text>
          </View>
          <Text style={styles.advisoryText}>
            Wheat is currently being grown on 100% of Nashik Rural area. Please check the Crops dashboard and consider diversifying to avoid market oversupply and drop in selling price.
          </Text>
          <TouchableOpacity 
            style={styles.advisoryBtn}
            onPress={() => router.push('/(tabs)/crops')}
          >
            <Text style={styles.advisoryBtnText}>View Village Details</Text>
            <Ionicons name="arrow-forward" size={14} color={Colors.light.accent} />
          </TouchableOpacity>
        </View>

        {/* Dynamic Activity / Crop plans */}
        <View style={styles.recentPlanHeader}>
          <Text style={styles.sectionTitle}>My Crop Plans</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/crops')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {crops.slice(0, 2).map((crop) => (
          <View key={crop.id} style={styles.cropCard}>
            <View style={styles.cropCardLeft}>
              <View style={styles.cropIconCircle}>
                <Ionicons name="leaf" size={20} color={Colors.light.primary} />
              </View>
              <View>
                <Text style={styles.cropName}>{crop.name}</Text>
                <Text style={styles.cropDetails}>
                  {crop.landArea} acres • {crop.season}
                </Text>
              </View>
            </View>
            <View style={styles.cropCardRight}>
              <View style={[
                styles.statusBadge, 
                crop.status === 'Planned' ? styles.statusPlanned : 
                crop.status === 'Sown' ? styles.statusSown :
                crop.status === 'Growing' ? styles.statusGrowing : styles.statusHarvested
              ]}>
                <Text style={[
                  styles.statusText,
                  crop.status === 'Planned' ? { color: '#2563EB' } : 
                  crop.status === 'Sown' ? { color: '#D97706' } :
                  crop.status === 'Growing' ? { color: '#059669' } : { color: '#4B5563' }
                ]}>
                  {crop.status}
                </Text>
              </View>
              <Text style={styles.cropDates}>Harvest: {crop.harvestDateStr}</Text>
            </View>
          </View>
        ))}

        {crops.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No crops planned yet. Tap 'Add Crop Plan' to start!</Text>
          </View>
        ) : null}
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
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.light.text,
  },
  phoneText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  profileBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  weatherCard: {
    backgroundColor: Colors.light.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  weatherInfo: {
    flex: 1,
  },
  weatherTemp: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  weatherCondition: {
    fontSize: 16,
    color: '#E8F2ED',
    fontWeight: '600',
    marginTop: 2,
  },
  weatherLocation: {
    fontSize: 12,
    color: '#A7C4B8',
    marginTop: 8,
  },
  weatherIconContainer: {
    alignItems: 'center',
  },
  weatherHumid: {
    fontSize: 10,
    color: '#A7C4B8',
    marginTop: 6,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    width: (width - 56) / 2,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  statIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statVal: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
    width: (width - 60) / 3,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  actionIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.light.text,
    textAlign: 'center',
  },
  advisoryBanner: {
    backgroundColor: Colors.light.accentLight,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  advisoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  advisoryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.accent,
    marginLeft: 6,
  },
  advisoryText: {
    fontSize: 12,
    color: '#7F1D1D',
    lineHeight: 18,
  },
  advisoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  advisoryBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.light.accent,
    marginRight: 4,
  },
  recentPlanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  cropCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  cropCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cropIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cropName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.text,
  },
  cropDetails: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  cropCardRight: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  statusPlanned: {
    backgroundColor: '#EEF2FF',
  },
  statusSown: {
    backgroundColor: '#FEF3C7',
  },
  statusGrowing: {
    backgroundColor: '#ECFDF5',
  },
  statusHarvested: {
    backgroundColor: '#F3F4F6',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  cropDates: {
    fontSize: 10,
    color: Colors.light.textSecondary,
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  emptyText: {
    color: Colors.light.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
  fpoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  fpoTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.5,
  },
  fpoSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3B82F6',
    marginTop: 2,
  },
  fpoNotifyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  fpoSectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  fpoOverviewGrid: {
    marginBottom: 24,
  },
  fpoOverviewRow: {
    flexDirection: 'row',
    gap: 12,
  },
  fpoOverviewCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.01,
    shadowRadius: 4,
    elevation: 1,
  },
  fpoCardIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fpoCardTextContent: {
    flex: 1,
  },
  fpoCardLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
  },
  fpoCardValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginTop: 2,
  },
  fpoChartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  fpoSeasonDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fpoSeasonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  fpoChartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 18,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  chartContainer: {
    flexDirection: 'row',
    height: 220,
  },
  yAxisContainer: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
    paddingRight: 10,
    width: 32,
  },
  yAxisLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  plotArea: {
    flex: 1,
    height: 180,
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  barsContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  barItemCol: {
    alignItems: 'center',
    width: '18%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barShape: {
    width: 24,
    borderRadius: 4,
  },
  barLabel: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: '700',
    marginTop: 8,
  },
  vendorTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E1B4B',
    letterSpacing: -0.5,
  },
  vendorSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4F46E5',
    marginTop: 2,
  },
  vendorNotifyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF2FF',
  },
  vendorSeeAllText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '700',
  },
  vendorProductImgContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vendorProductImg: {
    width: 38,
    height: 38,
    resizeMode: 'contain',
  },
  vendorProductInfo: {
    flex: 1,
  },
  vendorProductTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vendorProductName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  vendorStockStatus: {
    fontSize: 12,
    fontWeight: '700',
  },
  vendorProductPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 2,
  },
  buyerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#78350F',
    letterSpacing: -0.5,
  },
  buyerSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#D97706',
    marginTop: 2,
  },
  buyerNotifyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  buyerDemandsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  buyerSeeAllText: {
    fontSize: 14,
    color: '#D97706',
    fontWeight: '700',
  },
  buyerDemandsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 10,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  buyerDemandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  buyerCropCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  buyerCropImg: {
    width: 34,
    height: 34,
    resizeMode: 'contain',
  },
  buyerDemandInfo: {
    flex: 1,
  },
  buyerDemandTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buyerCropName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  buyerDemandLoc: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  buyerDemandQty: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 2,
  },
  buyerDemandDate: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 1,
  },
  govTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#064E3B',
    letterSpacing: -0.5,
  },
  govSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#10B981',
    marginTop: 2,
  },
  govNotifyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  govLegendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '700',
  },
  xAxisContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingHorizontal: 8,
  },
  xAxisLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '700',
    textAlign: 'center',
    width: 36,
  },
  machineryHeader: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  machineryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  machineryAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  machineryAvatarText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },
  machineryWelcome: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  machinerySubTitle: {
    fontSize: 12,
    color: '#A7F3D0',
    fontWeight: '700',
    marginTop: 2,
  },
  machineryNotifyBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  machineryNotifyBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  earningsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    paddingVertical: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  earningsLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  earningsValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#10B981',
  },
  progressRing: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#064E3B',
  },
  machineryActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  machineryActionBtn: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1FAE5',
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 10,
  },
  machineryActionIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  machineryActionText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#064E3B',
    textAlign: 'center',
    lineHeight: 14,
  },
  machinerySectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  machineryBadgeRed: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  machineryBadgeRedText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  machineryRequestsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 14,
    marginBottom: 20,
  },
  machineryRequestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  machineryFarmerName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#111827',
  },
  machineryRequestSub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    fontWeight: '600',
  },
  machineryRequestBtns: {
    flexDirection: 'row',
    gap: 6,
  },
  machineryApproveBtn: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  machineryApproveText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  machineryDetailsBtn: {
    borderWidth: 1,
    borderColor: '#064E3B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  machineryDetailsText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#064E3B',
  },
  fleetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  miniMap: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#EAEFEA',
    borderWidth: 1,
    borderColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fleetBookingNo: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  fleetMachineName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
    marginTop: 2,
  },
  fleetFarmer: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    marginTop: 2,
  },
  fleetRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  fleetStatusText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#10B981',
  },
  machineryFAB: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#064E3B',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#064E3B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 999,
  },
  machineryFABText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  insuranceDashboardTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#9F1239',
    letterSpacing: -0.5,
  },
  insuranceDashboardSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E11D48',
    marginTop: 2,
  },
  insuranceNotifyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFE4E6',
  },
  insuranceSeeAllText: {
    fontSize: 14,
    color: '#E11D48',
    fontWeight: '700',
  },
  insuranceUserAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insuranceAvatarTextCol: {
    fontSize: 14,
    fontWeight: '800',
  },
  insuranceClaimInfo: {
    flex: 1,
  },
  insuranceClaimTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  insuranceHolderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  insuranceStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  insuranceStatusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  insuranceClaimBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  insurancePolicyType: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  insuranceClaimAmount: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1F2937',
  },
  bankDashboardTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#115E59',
    letterSpacing: -0.5,
  },
  bankDashboardSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F766E',
    marginTop: 2,
  },
  bankNotifyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  bankSeeAllText: {
    fontSize: 14,
    color: '#0F766E',
    fontWeight: '700',
  },
  bankUserAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bankAvatarTextCol: {
    fontSize: 14,
    fontWeight: '800',
  },
  bankClaimInfo: {
    flex: 1,
  },
  bankClaimTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bankHolderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  bankStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  bankStatusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  bankClaimBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  bankPolicyType: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  bankClaimAmount: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1F2937',
  },
});
