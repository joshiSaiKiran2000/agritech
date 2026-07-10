import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions
} from 'react-native';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewCropPlanScreen() {
  const router = useRouter();
  const { addCropPlan } = useApp();

  // Form states
  const [selectedCrop, setSelectedCrop] = useState('Wheat');
  const [landArea, setLandArea] = useState('');
  const [selectedSeason, setSelectedSeason] = useState<'Kharif' | 'Rabi' | 'Zaid'>('Kharif');
  const [sowingDays, setSowingDays] = useState(7);
  const [growthPeriod, setGrowthPeriod] = useState(120);
  const [expectedYield, setExpectedYield] = useState('');
  const [inputCost, setInputCost] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [status, setStatus] = useState<'Planned' | 'Sown' | 'Growing' | 'Harvested'>('Planned');
  const [notes, setNotes] = useState('');
  const [harvestDateStr, setHarvestDateStr] = useState('');

  // Calculate dynamic harvest date
  useEffect(() => {
    const sowing = new Date();
    sowing.setDate(sowing.getDate() + sowingDays);
    
    const harvest = new Date(sowing);
    harvest.setDate(harvest.getDate() + growthPeriod);
    
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
    setHarvestDateStr(harvest.toLocaleDateString('en-GB', options));
  }, [sowingDays, growthPeriod]);

  const handleSave = () => {
    if (!landArea || isNaN(parseFloat(landArea))) {
      alert('Please enter a valid land area');
      return;
    }

    addCropPlan({
      name: selectedCrop,
      landArea: parseFloat(landArea),
      season: selectedSeason,
      sowingDays,
      growthPeriod,
      expectedYield: expectedYield ? parseFloat(expectedYield) : undefined,
      totalInputCost: inputCost ? parseFloat(inputCost) : undefined,
      salePricePerKg: salePrice ? parseFloat(salePrice) : undefined,
      status,
      notes: notes || undefined
    });

    router.replace('/(tabs)/crops');
  };

  // Lists of options
  const cropsList = ['Wheat', 'Rice', 'Maize', 'Sugarcane'];
  const seasonsList: ('Kharif' | 'Rabi' | 'Zaid')[] = ['Kharif', 'Rabi', 'Zaid'];
  const statusList: ('Planned' | 'Sown' | 'Growing' | 'Harvested')[] = ['Planned', 'Sown', 'Growing', 'Harvested'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Crop Plan</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Crop Selector */}
          <Text style={styles.label}>Crop</Text>
          <View style={styles.selectionRow}>
            {cropsList.map((crop) => (
              <TouchableOpacity
                key={crop}
                style={[
                  styles.selectorBtn,
                  selectedCrop === crop ? styles.selectorBtnActive : null
                ]}
                onPress={() => setSelectedCrop(crop)}
              >
                <Text 
                  style={[
                    styles.selectorBtnText,
                    selectedCrop === crop ? styles.selectorBtnTextActive : null
                  ]}
                >
                  {crop}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Land Area (acres) */}
          <Text style={styles.label}>Land area (acres)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g. 1.5"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            value={landArea}
            onChangeText={setLandArea}
          />

          {/* Season Selector */}
          <Text style={styles.label}>Season</Text>
          <View style={styles.selectionRow}>
            {seasonsList.map((season) => (
              <TouchableOpacity
                key={season}
                style={[
                  styles.selectorBtn,
                  selectedSeason === season ? styles.selectorBtnActive : null
                ]}
                onPress={() => setSelectedSeason(season)}
              >
                <Text 
                  style={[
                    styles.selectorBtnText,
                    selectedSeason === season ? styles.selectorBtnTextActive : null
                  ]}
                >
                  {season}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.helperText}>
            Auto-detected from sowing month: <Text style={{fontWeight: '700'}}>{selectedSeason.toUpperCase()}</Text> - {
              selectedSeason === 'Kharif' ? 'Jun-Oct (monsoon)' :
              selectedSeason === 'Rabi' ? 'Nov-Apr (winter)' : 'May-Jun (summer)'
            }
          </Text>

          {/* Sowing in (days from today) */}
          <Text style={styles.label}>Sowing in (days from today)</Text>
          <View style={styles.stepperContainer}>
            <TouchableOpacity 
              style={styles.stepperBtn}
              onPress={() => setSowingDays(prev => Math.max(0, prev - 1))}
            >
              <Ionicons name="remove" size={20} color={Colors.light.text} />
            </TouchableOpacity>
            <Text style={styles.stepperValue}>{sowingDays} days</Text>
            <TouchableOpacity 
              style={styles.stepperBtn}
              onPress={() => setSowingDays(prev => prev + 1)}
            >
              <Ionicons name="add" size={20} color={Colors.light.text} />
            </TouchableOpacity>
          </View>

          {/* Growth period (days) */}
          <Text style={styles.label}>Growth period (days)</Text>
          <View style={styles.stepperContainer}>
            <TouchableOpacity 
              style={styles.stepperBtn}
              onPress={() => setGrowthPeriod(prev => Math.max(10, prev - 5))}
            >
              <Ionicons name="remove" size={20} color={Colors.light.text} />
            </TouchableOpacity>
            <Text style={styles.stepperValue}>{growthPeriod} days</Text>
            <TouchableOpacity 
              style={styles.stepperBtn}
              onPress={() => setGrowthPeriod(prev => prev + 5)}
            >
              <Ionicons name="add" size={20} color={Colors.light.text} />
            </TouchableOpacity>
          </View>
          <Text style={styles.helperText}>
            Harvest expected around <Text style={{fontWeight: '700', color: Colors.light.primary}}>{harvestDateStr}</Text>
          </Text>

          {/* Expected Yield */}
          <Text style={styles.label}>Expected yield (kg)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Optional — auto-estimated"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            value={expectedYield}
            onChangeText={setExpectedYield}
          />

          {/* Economics (optional) */}
          <Text style={styles.label}>Economics (optional)</Text>
          <View style={styles.economicsRow}>
            <View style={styles.econInputContainer}>
              <Text style={styles.currencySymbol}>₹</Text>
              <TextInput
                style={styles.econInput}
                placeholder="Total input cost"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={inputCost}
                onChangeText={setInputCost}
              />
            </View>
            <View style={styles.econInputContainer}>
              <Text style={styles.currencySymbol}>₹</Text>
              <TextInput
                style={styles.econInput}
                placeholder="Sale price / kg"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={salePrice}
                onChangeText={setSalePrice}
              />
            </View>
          </View>

          {/* Status */}
          <Text style={styles.label}>Status</Text>
          <View style={styles.statusRow}>
            {statusList.map((s) => (
              <TouchableOpacity
                key={s}
                style={[
                  styles.statusBtn,
                  status === s ? styles.statusBtnActive : null
                ]}
                onPress={() => setStatus(s)}
              >
                <Text 
                  style={[
                    styles.statusBtnText,
                    status === s ? styles.statusBtnTextActive : null
                  ]}
                >
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Notes */}
          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.textInput, styles.textArea]}
            placeholder="Optional — irrigation plan, seed variety..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={4}
            value={notes}
            onChangeText={setNotes}
          />

          {/* Save Button */}
          <TouchableOpacity 
            style={styles.saveBtn}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark" size={20} color="#FFFFFF" style={styles.saveBtnIcon} />
            <Text style={styles.saveBtnText}>Save Crop Plan</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 8,
    marginTop: 16,
  },
  selectionRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  selectorBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    minWidth: 70,
    alignItems: 'center',
  },
  selectorBtnActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  selectorBtnText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    fontWeight: '600',
  },
  selectorBtnTextActive: {
    color: '#FFFFFF',
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    fontSize: 15,
    color: Colors.light.text,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  helperText: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginTop: 6,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    height: 52,
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  stepperBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperValue: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.text,
  },
  economicsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  econInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
  },
  currencySymbol: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    marginRight: 6,
    fontWeight: '500',
  },
  econInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.light.text,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  statusBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  statusBtnActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  statusBtnText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontWeight: '600',
  },
  statusBtnTextActive: {
    color: '#FFFFFF',
  },
  saveBtn: {
    backgroundColor: Colors.light.primary,
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  saveBtnIcon: {
    marginRight: 8,
  },
});
