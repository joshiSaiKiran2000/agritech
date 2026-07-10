import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions,
  ProgressBarAndroid, // We will build a custom progress bar for cross platform compatibility
} from 'react-native';
import { useApp, CropPlan } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

// Custom Progress Bar Component
const CustomProgressBar = ({ progress, color }: { progress: number; color: string }) => (
  <View style={styles.progressContainer}>
    <View style={[styles.progressBar, { width: `${Math.min(progress * 100, 100)}%`, backgroundColor: color }]} />
  </View>
);

export default function CropsScreen() {
  const [activeTab, setActiveTab] = useState<'my' | 'village' | 'mandal'>('my');
  const { crops, villageStats, mandalStats } = useApp();
  const router = useRouter();

  // User details & metrics
  const totalLandOwned = 5; // Suppose farmer owns 5 acres
  const userTotalArea = crops.reduce((sum, c) => sum + c.landArea, 0);
  const landUtilPct = Math.round((userTotalArea / totalLandOwned) * 100);
  const unusedLand = totalLandOwned - userTotalArea;

  const renderMyCrops = () => {
    return (
      <View style={styles.myCropsContainer}>
        {/* Land Utilisation Card */}
        <View style={styles.utilizationCard}>
          <View style={styles.utilizationHeader}>
            <Text style={styles.utilTextBig}>{landUtilPct}%</Text>
            <View style={styles.utilTextContainer}>
              <Text style={styles.utilTitle}>Land utilisation</Text>
              <Text style={styles.utilSubtitle}>
                {userTotalArea} of {totalLandOwned} acres planned • {unusedLand > 0 ? `${unusedLand} unused` : 'Fully utilised'}
              </Text>
            </View>
          </View>
          <View style={styles.utilBarContainer}>
            <View style={[styles.utilBarFill, { width: `${Math.min(landUtilPct, 100)}%` }]} />
          </View>
          <View style={styles.utilLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.light.primary }]} />
              <Text style={styles.legendLabel}>Other • {userTotalArea} ac</Text>
            </View>
          </View>
        </View>

        {/* Crops List */}
        <Text style={styles.listSectionTitle}>Other</Text>
        <Text style={styles.listSectionCount}>{crops.length} plan</Text>

        {crops.map((crop) => (
          <View key={crop.id} style={styles.myCropItemCard}>
            <View style={styles.myCropHeader}>
              <View style={styles.myCropTitleContainer}>
                <Text style={styles.myCropName}>{crop.name}</Text>
                <View style={styles.myCropBadge}>
                  <Text style={styles.myCropBadgeText}>{crop.status}</Text>
                </View>
              </View>
            </View>
            <Text style={styles.myCropDetails}>
              {crop.landArea} acres • Expected {crop.expectedYield ? `${crop.expectedYield} kg` : 'N/A'}
            </Text>
            
            <View style={styles.myCropTimeline}>
              <View style={styles.timelineItem}>
                <Text style={styles.timelineLabel}>SOWING</Text>
                <Text style={styles.timelineVal}>{crop.sowingDateStr}</Text>
              </View>
              <View style={styles.timelineSeparator} />
              <View style={styles.timelineItem}>
                <Text style={styles.timelineLabel}>HARVEST</Text>
                <Text style={styles.timelineVal}>{crop.harvestDateStr}</Text>
              </View>
            </View>
          </View>
        ))}

        {crops.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="leaf-outline" size={48} color={Colors.light.textSecondary} />
            <Text style={styles.emptyStateText}>No active crop plans</Text>
            <TouchableOpacity 
              style={styles.emptyStateBtn}
              onPress={() => router.push('/new-crop-plan')}
            >
              <Text style={styles.emptyStateBtnText}>Create Crop Plan</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    );
  };

  const renderVillageDashboard = () => {
    return (
      <View style={styles.dashboardContainer}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.dashboardStatCard}>
            <Text style={styles.dbStatVal}>{villageStats.totalArea}</Text>
            <Text style={styles.dbStatMetric}>ACRES</Text>
            <Text style={styles.dbStatLabel}>Total area</Text>
          </View>
          
          <View style={styles.dashboardStatCard}>
            <Text style={styles.dbStatVal}>{villageStats.activeFarmers}</Text>
            <Text style={styles.dbStatMetric}>ACTIVE</Text>
            <Text style={styles.dbStatLabel}>Farmers</Text>
          </View>

          <View style={styles.dashboardStatCard}>
            <Text style={styles.dbStatVal}>{villageStats.varieties}</Text>
            <Text style={styles.dbStatMetric}>VARIETIES</Text>
            <Text style={styles.dbStatLabel}>Crops</Text>
          </View>
        </View>

        {/* Community Advisory Box */}
        {villageStats.advisory ? (
          <View style={styles.advisoryBox}>
            <View style={styles.advisoryTitleRow}>
              <Ionicons name="bulb" size={18} color="#C2410C" />
              <Text style={styles.advisoryBoxTitle}>Community Advisory</Text>
            </View>
            <Text style={styles.advisoryBoxText}>{villageStats.advisory}</Text>
          </View>
        ) : null}

        {/* Crop distribution */}
        <Text style={styles.dbSectionTitle}>Crop distribution</Text>
        
        {villageStats.distribution.map((dist, idx) => (
          <View key={idx} style={styles.distributionCard}>
            <View style={styles.distHeader}>
              <Text style={styles.distCropName}>{dist.name}</Text>
              
              <View style={[
                styles.distBadge, 
                dist.status.includes('Oversupply') ? styles.distBadgeWarning : styles.distBadgeNormal
              ]}>
                <Text style={[
                  styles.distBadgeText,
                  dist.status.includes('Oversupply') ? { color: Colors.light.accent } : { color: '#047857' }
                ]}>
                  {dist.status}
                </Text>
              </View>

              <Text style={styles.distArea}>{dist.area} ac</Text>
            </View>

            <CustomProgressBar 
              progress={dist.percentage / 100} 
              color={dist.status.includes('Oversupply') ? Colors.light.accent : Colors.light.primary} 
            />

            <View style={styles.distFooter}>
              <Text style={styles.distFooterText}>{dist.farmers} farmers • {dist.yield} kg expected</Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  const renderMandalDashboard = () => {
    return (
      <View style={styles.dashboardContainer}>
        {/* Mandal Header Info */}
        <View style={styles.mandalHeaderBlock}>
          <View style={styles.mandalIconCircle}>
            <Ionicons name="business" size={24} color="#FFFFFF" />
          </View>
          <View>
            <Text style={styles.mandalTitle}>Nashik Central Mandal</Text>
            <Text style={styles.mandalSubtitle}>Nashik, Maharashtra • {mandalStats.villagesCount} villages</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.dashboardStatCard}>
            <Text style={styles.dbStatVal}>{mandalStats.totalArea}</Text>
            <Text style={styles.dbStatMetric}>ACRES</Text>
            <Text style={styles.dbStatLabel}>Total area</Text>
          </View>
          
          <View style={styles.dashboardStatCard}>
            <Text style={styles.dbStatVal}>{mandalStats.activeFarmers}</Text>
            <Text style={styles.dbStatMetric}>ACTIVE</Text>
            <Text style={styles.dbStatLabel}>Farmers</Text>
          </View>

          <View style={styles.dashboardStatCard}>
            <Text style={styles.dbStatVal}>{mandalStats.villagesCount}</Text>
            <Text style={styles.dbStatMetric}>MANDAL</Text>
            <Text style={styles.dbStatLabel}>Villages</Text>
          </View>
        </View>

        {/* Mandal Advisory */}
        {mandalStats.advisory ? (
          <View style={styles.advisoryBox}>
            <View style={styles.advisoryTitleRow}>
              <Ionicons name="bulb" size={18} color="#C2410C" />
              <Text style={styles.advisoryBoxTitle}>Mandal-level advisory</Text>
            </View>
            <Text style={styles.advisoryBoxText}>{mandalStats.advisory}</Text>
          </View>
        ) : null}

        {/* Crop distribution */}
        <Text style={styles.dbSectionTitle}>Crop distribution — mandal</Text>
        
        {mandalStats.distribution.map((dist, idx) => (
          <View key={idx} style={styles.distributionCard}>
            <View style={styles.distHeader}>
              <Text style={styles.distCropName}>{dist.name}</Text>
              
              <View style={[
                styles.distBadge, 
                dist.status.includes('Oversupply') ? styles.distBadgeWarning : styles.distBadgeNormal
              ]}>
                <Text style={[
                  styles.distBadgeText,
                  dist.status.includes('Oversupply') ? { color: Colors.light.accent } : { color: '#047857' }
                ]}>
                  {dist.status}
                </Text>
              </View>

              <Text style={styles.distArea}>{dist.area} ac</Text>
            </View>

            <CustomProgressBar 
              progress={dist.percentage / 100} 
              color={dist.status.includes('Oversupply') ? Colors.light.accent : Colors.light.primary} 
            />

            <View style={styles.distFooter}>
              <Text style={styles.distFooterText}>{dist.farmers} farmers • {dist.yield} kg expected</Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Upper header */}
      <View style={styles.topHeader}>
        <Text style={styles.headerTitle}>Crops</Text>
        <Text style={styles.locationSub}>Nashik Rural · Nashik Central Mandal</Text>
      </View>

      {/* Tab Switcher */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'my' ? styles.tabActive : null]}
          onPress={() => setActiveTab('my')}
        >
          <Text style={[styles.tabText, activeTab === 'my' ? styles.tabTextActive : null]}>My Crops</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'village' ? styles.tabActive : null]}
          onPress={() => setActiveTab('village')}
        >
          <Text style={[styles.tabText, activeTab === 'village' ? styles.tabTextActive : null]}>Village Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'mandal' ? styles.tabActive : null]}
          onPress={() => setActiveTab('mandal')}
        >
          <Text style={[styles.tabText, activeTab === 'mandal' ? styles.tabTextActive : null]}>Mandal Dashboard</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {activeTab === 'my' && renderMyCrops()}
        {activeTab === 'village' && renderVillageDashboard()}
        {activeTab === 'mandal' && renderMandalDashboard()}
      </ScrollView>

      {/* Floating Action Button for adding Crop Plan (only on My Crops) */}
      {activeTab === 'my' && (
        <TouchableOpacity 
          style={styles.fab}
          onPress={() => router.push('/new-crop-plan')}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={30} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  topHeader: {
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#EAEFEA',
    borderRadius: 10,
    padding: 3,
    marginHorizontal: 20,
    marginBottom: 15,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: Colors.light.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.light.textSecondary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 90, // Leave space for FAB and tab bar
  },
  
  // My Crops styles
  myCropsContainer: {},
  utilizationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  utilizationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  utilTextBig: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.light.primary,
    marginRight: 12,
  },
  utilTextContainer: {
    flex: 1,
  },
  utilTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
  },
  utilSubtitle: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  utilBarContainer: {
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  utilBarFill: {
    height: '100%',
    backgroundColor: Colors.light.primary,
    borderRadius: 4,
  },
  utilLegend: {
    flexDirection: 'row',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 11,
    color: Colors.light.textSecondary,
  },
  listSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  listSectionCount: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginBottom: 12,
  },
  myCropItemCard: {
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
  myCropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  myCropTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  myCropName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.text,
  },
  myCropBadge: {
    backgroundColor: Colors.light.primaryLight,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 4,
  },
  myCropBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  myCropDetails: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginBottom: 12,
  },
  myCropTimeline: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    justifyContent: 'space-between',
  },
  timelineItem: {
    flex: 1,
  },
  timelineLabel: {
    fontSize: 9,
    color: Colors.light.textSecondary,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  timelineVal: {
    fontSize: 12,
    color: Colors.light.text,
    fontWeight: '600',
    marginTop: 2,
  },
  timelineSeparator: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 12,
  },

  // Dashboard Common Styles
  dashboardContainer: {},
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dashboardStatCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    width: (width - 64) / 3,
    borderWidth: 1,
    borderColor: '#E8EFEA',
    shadowColor: '#144D39',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  dbStatVal: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.light.text,
  },
  dbStatMetric: {
    fontSize: 9,
    color: Colors.light.textSecondary,
    fontWeight: '700',
    marginTop: 2,
  },
  dbStatLabel: {
    fontSize: 10,
    color: Colors.light.textSecondary,
    marginTop: 1,
  },
  advisoryBox: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1.5,
    borderColor: '#FEF3C7',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  advisoryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  advisoryBoxTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#C2410C',
  },
  advisoryBoxText: {
    fontSize: 12,
    color: '#9A3412',
    lineHeight: 18,
  },
  dbSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 12,
  },
  distributionCard: {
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
  distHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  distCropName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.text,
    marginRight: 8,
  },
  distBadge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 99,
  },
  distBadgeWarning: {
    backgroundColor: Colors.light.accentLight,
  },
  distBadgeNormal: {
    backgroundColor: '#ECFDF5',
  },
  distBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  distArea: {
    marginLeft: 'auto',
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
  },
  progressContainer: {
    height: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 3,
    overflow: 'hidden',
    marginVertical: 4,
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  distFooter: {
    marginTop: 8,
  },
  distFooterText: {
    fontSize: 11,
    color: Colors.light.textSecondary,
  },

  // Mandal Specific Styles
  mandalHeaderBlock: {
    backgroundColor: '#1E4620',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  mandalIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mandalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  mandalSubtitle: {
    fontSize: 11,
    color: '#A7C4B8',
    marginTop: 2,
  },

  // Floating Action Button
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },

  // Empty State
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    marginTop: 20,
  },
  emptyStateText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 12,
    marginBottom: 16,
  },
  emptyStateBtn: {
    backgroundColor: Colors.light.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  emptyStateBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});
