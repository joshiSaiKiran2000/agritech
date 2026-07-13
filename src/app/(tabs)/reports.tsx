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

interface ReportItem {
  id: string;
  title: string;
  date: string;
  size: string;
  category: 'Production' | 'Distribution' | 'Financial';
}

export default function ReportsScreen() {
  const reports: ReportItem[] = [
    { id: 'rep1', title: 'Planned Crop Production Report - Kharif 2024', date: '10 Jun 2024', size: '1.2 MB', category: 'Production' },
    { id: 'rep2', title: 'Seed & Fertilizer Distribution Ledger', date: '05 Jun 2024', size: '840 KB', category: 'Distribution' },
    { id: 'rep3', title: 'FPO Financial Summary Q1', date: '01 Jun 2024', size: '2.4 MB', category: 'Financial' },
    { id: 'rep4', title: 'Acreage and Village Diversity Audit', date: '28 May 2024', size: '1.8 MB', category: 'Production' },
  ];

  const handleDownload = (title: string) => {
    Alert.alert("Download Complete", `Report "${title}" has been saved to your downloads.`);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Production': return '#3B82F6';
      case 'Distribution': return '#10B981';
      case 'Financial': return '#8B5CF6';
      default: return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FPO Reports</Text>
        <Text style={styles.headerSubtitle}>Official ledgers and analytical files</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {reports.map((report) => (
            <View key={report.id} style={styles.reportCard}>
              <View style={styles.cardHeader}>
                <View style={[styles.badge, { backgroundColor: getCategoryColor(report.category) + '15' }]}>
                  <Text style={[styles.badgeText, { color: getCategoryColor(report.category) }]}>
                    {report.category}
                  </Text>
                </View>
                <Text style={styles.reportSize}>{report.size}</Text>
              </View>

              <Text style={styles.reportTitle}>{report.title}</Text>
              <Text style={styles.reportDate}>Generated on {report.date}</Text>

              <View style={styles.divider} />

              <TouchableOpacity 
                style={styles.downloadBtn} 
                onPress={() => handleDownload(report.title)}
              >
                <Ionicons name="download-outline" size={18} color={Colors.light.primary} />
                <Text style={styles.downloadBtnText}>Download PDF</Text>
              </TouchableOpacity>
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
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  listContainer: {
    gap: 16,
  },
  reportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.01,
    shadowRadius: 4,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  reportSize: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  reportTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 20,
  },
  reportDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 12,
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#EAEFEA',
    paddingVertical: 8,
    borderRadius: 8,
  },
  downloadBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.primary,
  },
});
