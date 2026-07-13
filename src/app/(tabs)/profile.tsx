import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Dimensions,
  Alert
} from 'react-native';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { phoneNumber, userName, userRole, logout, crops } = useApp();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Logout", 
          style: "destructive",
          onPress: () => {
            logout();
            router.replace('/login');
          }
        }
      ]
    );
  };

  const totalCropsArea = crops.reduce((sum, c) => sum + c.landArea, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Card Header */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.profileAvatarRow}>
            <View style={styles.avatarContainer}>
              <Ionicons 
                name={
                  userRole === 'Farmer' ? 'leaf' :
                  userRole === 'Village Admin' ? 'shield-checkmark' :
                  userRole === 'FPO Admin' ? 'business' :
                  userRole === 'Buyer' ? 'cart' :
                  userRole === 'Vendor' ? 'storefront' :
                  userRole === 'Gov. Officer' ? 'flag' : 'person'
                } 
                size={44} 
                color={Colors.light.primary} 
              />
            </View>
            <View>
              <Text style={styles.farmerName}>{userName || 'Ramrao Patil'}</Text>
              <Text style={styles.farmerPhone}>+91 {phoneNumber || '9999999999'}</Text>
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={14} color="#059669" />
                <Text style={styles.verifiedText}>Verified {userRole || 'Farmer'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Farmer Info Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>Nashik</Text>
            <Text style={styles.statLabel}>District</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>5 Acres</Text>
            <Text style={styles.statLabel}>Total Land</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{crops.length}</Text>
            <Text style={styles.statLabel}>Crops Sown</Text>
          </View>
        </View>

        {/* Options Section */}
        <Text style={styles.sectionTitle}>Account Settings</Text>

        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert("Language", "Selected language: English. Marathi (मराठी) and Hindi (हिंदी) translations are coming soon!")}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIconBox, { backgroundColor: '#EEF2FF' }]}>
                <Ionicons name="language" size={20} color="#4F46E5" />
              </View>
              <Text style={styles.menuItemText}>Change Language</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert("Bank Details", "Edit or add bank account for KrishiSetu direct selling benefits.")}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIconBox, { backgroundColor: '#F0FDF4' }]}>
                <Ionicons name="wallet" size={20} color="#16A34A" />
              </View>
              <Text style={styles.menuItemText}>Bank Details</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert("Help & Support", "Call Support Toll-Free: 1800 123 4567\nTiming: 9 AM - 6 PM")}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIconBox, { backgroundColor: '#FFF7ED' }]}>
                <Ionicons name="help-circle" size={20} color="#EA580C" />
              </View>
              <Text style={styles.menuItemText}>Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>More</Text>

        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert("About KrishiSetu", "KrishiSetu Version 2.4.0\nCreated with Expo & React Native.")}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIconBox, { backgroundColor: '#F3F4F6' }]}>
                <Ionicons name="information-circle" size={20} color="#4B5563" />
              </View>
              <Text style={styles.menuItemText}>About App</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIconBox, { backgroundColor: '#FEF2F2' }]}>
                <Ionicons name="log-out" size={20} color="#DC2626" />
              </View>
              <Text style={[styles.menuItemText, { color: '#DC2626' }]}>Logout</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.versionText}>KrishiSetu App • Version 2.4.0</Text>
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
    paddingVertical: 20,
  },
  profileHeaderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 20,
  },
  profileAvatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.light.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  farmerName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.light.text,
  },
  farmerPhone: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 6,
    alignSelf: 'flex-start',
    gap: 4,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#059669',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.light.text,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 10,
    marginLeft: 4,
  },
  menuContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.text,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 10,
    marginBottom: 20,
  },
});
