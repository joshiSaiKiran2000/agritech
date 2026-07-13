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
import { useApp } from '@/context/AppContext';
import { useRouter } from 'expo-router';

export default function MoreScreen() {
  const { logout } = useApp();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out from Sahakar FPO Admin account?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Log Out", 
          style: "destructive",
          onPress: () => {
            logout();
            router.replace('/login');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FPO Actions</Text>
        <Text style={styles.headerSubtitle}>Sahakar FPO Control Panel</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* FPO Info Box */}
        <View style={styles.profileBox}>
          <View style={styles.avatarBg}>
            <Ionicons name="business" size={32} color={Colors.light.primary} />
          </View>
          <View>
            <Text style={styles.fpoName}>Sahakar FPO</Text>
            <Text style={styles.fpoRegNo}>Reg No: FPO-83921-MND</Text>
          </View>
        </View>

        {/* Options List */}
        <View style={styles.optionsGroup}>
          <TouchableOpacity style={styles.optionRow} onPress={() => Alert.alert("FPO Profile", "FPO Details: Mandya District Agricultural Cooperative Union.")}>
            <View style={styles.optionLeft}>
              <View style={[styles.optionIconBg, { backgroundColor: '#E0F2FE' }]}>
                <Ionicons name="information-circle" size={20} color="#0284C7" />
              </View>
              <Text style={styles.optionText}>FPO Profile Details</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionRow} onPress={() => Alert.alert("Admins List", "Admins: Rajesh Gowda (Senior Inspector), Siddaramaiah K.")}>
            <View style={styles.optionLeft}>
              <View style={[styles.optionIconBg, { backgroundColor: '#F3E8FF' }]}>
                <Ionicons name="people-circle" size={20} color="#7C3AED" />
              </View>
              <Text style={styles.optionText}>Manage FPO Admins</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionRow} onPress={() => Alert.alert("Settings", "FPO Dashboard refresh rate: 5 mins.")}>
            <View style={styles.optionLeft}>
              <View style={[styles.optionIconBg, { backgroundColor: '#F3F4F6' }]}>
                <Ionicons name="settings" size={20} color="#4B5563" />
              </View>
              <Text style={styles.optionText}>FPO App Settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionRow} onPress={handleLogout}>
            <View style={styles.optionLeft}>
              <View style={[styles.optionIconBg, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="log-out" size={20} color="#EF4444" />
              </View>
              <Text style={[styles.optionText, { color: '#EF4444' }]}>Log Out FPO Account</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#EF4444" />
          </TouchableOpacity>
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
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  profileBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  avatarBg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EAEFEA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fpoName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111827',
  },
  fpoRegNo: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 3,
  },
  optionsGroup: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    overflow: 'hidden',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },
});
