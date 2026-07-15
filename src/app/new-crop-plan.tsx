import { Colors } from "@/constants/theme";
import { useApp } from "@/context/AppContext";
import {
  CROP_DATA,
  FlatCrop,
  getCategoriesForNiche,
  searchCrops,
} from "@/data/crops";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface PickerOption {
  key: string;
  title: string;
  subtitle?: string;
}

// Color-coded icon per niche so the category list is scannable at a glance,
// same visual language as the role cards on the signup screen.
const NICHE_STYLE: Record<
  string,
  { icon: keyof typeof Ionicons.glyphMap; color: string; bg: string }
> = {
  Cereals: { icon: "leaf", color: "#B45309", bg: "#FEF3C7" },
  Millets: { icon: "nutrition", color: "#A16207", bg: "#FEF9C3" },
  Pulses: { icon: "ellipse", color: "#92400E", bg: "#FFEDD5" },
  Oilseeds: { icon: "water", color: "#CA8A04", bg: "#FEF9C3" },
  "Sugar Crop": { icon: "ice-cream", color: "#DB2777", bg: "#FCE7F3" },
  "Fiber Crop": { icon: "shirt", color: "#2563EB", bg: "#DBEAFE" },
  "Cash Crop": { icon: "cash", color: "#059669", bg: "#D1FAE5" },
  Fruits: { icon: "nutrition", color: "#DC2626", bg: "#FEE2E2" },
  Vegetables: { icon: "leaf", color: "#16A34A", bg: "#DCFCE7" },
  "Spices & Condiments": { icon: "flame", color: "#EA580C", bg: "#FFEDD5" },
  Plantation: { icon: "cafe", color: "#78350F", bg: "#EFE3D3" },
  "Medicinal & Aromatic": { icon: "medkit", color: "#0D9488", bg: "#CCFBF1" },
  Floriculture: { icon: "flower", color: "#DB2777", bg: "#FCE7F3" },
  "Fodder & Others": { icon: "paw", color: "#65A30D", bg: "#ECFCCB" },
};
const DEFAULT_NICHE_STYLE = { icon: "leaf" as const, color: Colors.light.primary, bg: Colors.light.primaryLight };

export default function NewCropPlanScreen() {
  const router = useRouter();
  const { addCropPlan } = useApp();

  // Form states — Niche > Crop (category) > Variety, backed by the full
  // reference dataset in src/data/crops.ts, plus free-text search over it.
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNiche, setSelectedNiche] = useState(CROP_DATA[0].niche);
  const [selectedCategory, setSelectedCategory] = useState(
    CROP_DATA[0].categories[0].category
  );
  const [selectedVariety, setSelectedVariety] = useState(
    CROP_DATA[0].categories[0].varieties[0]?.variety || ""
  );
  const [landArea, setLandArea] = useState("");
  const [selectedSeason, setSelectedSeason] = useState<
    "Kharif" | "Rabi" | "Zaid"
  >("Kharif");
  const [sowingDays, setSowingDays] = useState(7);
  const [growthPeriod, setGrowthPeriod] = useState(120);
  const [expectedYield, setExpectedYield] = useState("");
  const [inputCost, setInputCost] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [status, setStatus] = useState<
    "Planned" | "Sown" | "Growing" | "Harvested"
  >("Planned");
  const [notes, setNotes] = useState("");
  const [harvestDateStr, setHarvestDateStr] = useState("");

  // Calculate dynamic harvest date
  useEffect(() => {
    const sowing = new Date();
    sowing.setDate(sowing.getDate() + sowingDays);

    const harvest = new Date(sowing);
    harvest.setDate(harvest.getDate() + growthPeriod);

    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
    };
    setHarvestDateStr(harvest.toLocaleDateString("en-GB", options));
  }, [sowingDays, growthPeriod]);

  const handleSave = () => {
    if (!landArea || isNaN(parseFloat(landArea))) {
      alert("Please enter a valid land area");
      return;
    }

    addCropPlan({
      name: selectedCategory,
      variety: selectedVariety || undefined,
      scientificName: selectedScientificName,
      landArea: parseFloat(landArea),
      season: selectedSeason,
      sowingDays,
      growthPeriod,
      expectedYield: expectedYield ? parseFloat(expectedYield) : undefined,
      totalInputCost: inputCost ? parseFloat(inputCost) : undefined,
      salePricePerKg: salePrice ? parseFloat(salePrice) : undefined,
      status,
      notes: notes || undefined,
    });

    router.replace("/(tabs)/crops");
  };

  // Lists of options
  const categoriesForNiche = getCategoriesForNiche(selectedNiche);
  const varietiesForCategory =
    categoriesForNiche.find((c) => c.category === selectedCategory)
      ?.varieties || [];
  const selectedScientificName = varietiesForCategory.find(
    (v) => v.variety === selectedVariety
  )?.scientificName;
  const nicheStyle = NICHE_STYLE[selectedNiche] || DEFAULT_NICHE_STYLE;
  const searchResults = searchCrops(searchQuery);
  const seasonsList: ("Kharif" | "Rabi" | "Zaid")[] = [
    "Kharif",
    "Rabi",
    "Zaid",
  ];
  const statusList: ("Planned" | "Sown" | "Growing" | "Harvested")[] = [
    "Planned",
    "Sown",
    "Growing",
    "Harvested",
  ];

  const handleSelectNiche = (niche: string) => {
    setSelectedNiche(niche);
    const categories = getCategoriesForNiche(niche);
    const firstCategory = categories[0];
    if (firstCategory) {
      setSelectedCategory(firstCategory.category);
      setSelectedVariety(firstCategory.varieties[0]?.variety || "");
    }
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    const varieties =
      categoriesForNiche.find((c) => c.category === category)?.varieties ||
      [];
    setSelectedVariety(varieties[0]?.variety || "");
  };

  const handleSelectFromSearch = (result: FlatCrop) => {
    setSelectedNiche(result.niche);
    setSelectedCategory(result.category);
    setSelectedVariety(result.variety);
    setSearchQuery("");
  };

  // Category / Crop / Variety drill-down, presented as a single guided flow
  // (breadcrumb + segmented steps) inside one bottom sheet, backed by a
  // searchable, virtualized list — this is what scales once the option
  // list grows large (e.g. once this is backed by a live API instead of
  // the bundled dataset), unlike static inline chips.
  const [cropModalVisible, setCropModalVisible] = useState(false);
  const [modalStep, setModalStep] = useState<"niche" | "category" | "variety">(
    "niche"
  );
  const [pickerFilter, setPickerFilter] = useState("");

  const openCropModal = () => {
    setModalStep("niche");
    setPickerFilter("");
    setCropModalVisible(true);
  };
  const closeCropModal = () => setCropModalVisible(false);
  const goToStep = (step: "niche" | "category" | "variety") => {
    setModalStep(step);
    setPickerFilter("");
  };

  const STEPS: { key: "niche" | "category" | "variety"; label: string }[] = [
    { key: "niche", label: "Category" },
    { key: "category", label: "Crop" },
    { key: "variety", label: "Variety" },
  ];

  const pickerOptions: PickerOption[] = useMemo(() => {
    if (modalStep === "niche") {
      return CROP_DATA.map((n) => ({
        key: n.niche,
        title: n.niche,
        subtitle: `${n.categories.length} crops`,
      }));
    }
    if (modalStep === "category") {
      return categoriesForNiche.map((c) => ({
        key: c.category,
        title: c.category,
        subtitle: `${c.varieties.length} varieties`,
      }));
    }
    return varietiesForCategory.map((v) => ({
      key: v.variety,
      title: v.variety,
      subtitle: v.scientificName,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalStep, selectedNiche, selectedCategory]);

  const filteredPickerOptions = useMemo(() => {
    const q = pickerFilter.trim().toLowerCase();
    if (!q) return pickerOptions;
    return pickerOptions.filter((o) => o.title.toLowerCase().includes(q));
  }, [pickerOptions, pickerFilter]);

  const selectedPickerValue =
    modalStep === "niche"
      ? selectedNiche
      : modalStep === "category"
      ? selectedCategory
      : selectedVariety;

  const handlePickerSelect = (key: string) => {
    if (modalStep === "niche") {
      handleSelectNiche(key);
      goToStep("category");
    } else if (modalStep === "category") {
      handleSelectCategory(key);
      const varieties =
        getCategoriesForNiche(selectedNiche).find((c) => c.category === key)
          ?.varieties || [];
      if (varieties.length > 0) goToStep("variety");
      else closeCropModal();
    } else {
      setSelectedVariety(key);
      closeCropModal();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Crop Plan</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Crop Search */}
          <Text style={styles.label}>Crop</Text>
          <View style={styles.searchInputContainer}>
            <Ionicons
              name="search"
              size={18}
              color={Colors.light.textSecondary}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search crop or variety"
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              numberOfLines={1}
            />
            {searchQuery ? (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={Colors.light.textSecondary}
                />
              </TouchableOpacity>
            ) : null}
          </View>

          {searchQuery.trim() ? (
            <View style={styles.searchResults}>
              {searchResults.length === 0 ? (
                <Text style={styles.noResultsText}>No matches found</Text>
              ) : (
                searchResults.map((r, idx) => (
                  <TouchableOpacity
                    key={`${r.category}-${r.variety}-${idx}`}
                    style={styles.searchResultRow}
                    onPress={() => handleSelectFromSearch(r)}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.searchResultTitle}>
                        {r.category} — {r.variety}
                      </Text>
                      <Text style={styles.searchResultSub}>
                        {r.niche} · {r.scientificName}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={16}
                      color={Colors.light.textSecondary}
                    />
                  </TouchableOpacity>
                ))
              )}
            </View>
          ) : (
            <TouchableOpacity
              style={styles.cropSummaryCard}
              onPress={openCropModal}
              activeOpacity={0.85}
            >
              <View
                style={[
                  styles.cropSummaryIconCircle,
                  { backgroundColor: nicheStyle.bg },
                ]}
              >
                <Ionicons
                  name={nicheStyle.icon}
                  size={22}
                  color={nicheStyle.color}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cropSummaryNiche}>{selectedNiche}</Text>
                <Text style={styles.cropSummaryName} numberOfLines={1}>
                  {selectedCategory}
                  {selectedVariety ? ` · ${selectedVariety}` : ""}
                </Text>
                {selectedScientificName ? (
                  <Text style={styles.cropSummaryScientific}>
                    {selectedScientificName}
                  </Text>
                ) : null}
              </View>
              <View style={styles.cropSummaryChangeBtn}>
                <Text style={styles.cropSummaryChangeText}>Change</Text>
                <Ionicons
                  name="chevron-forward"
                  size={14}
                  color={Colors.light.primary}
                />
              </View>
            </TouchableOpacity>
          )}

          <Modal
            visible={cropModalVisible}
            transparent
            animationType="slide"
            onRequestClose={closeCropModal}
          >
            <View style={styles.modalOverlay}>
              <TouchableOpacity
                style={styles.modalOverlayTouchable}
                activeOpacity={1}
                onPress={closeCropModal}
              />
              <View style={styles.modalSheet}>
                <View style={styles.modalDragHandle} />

                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Select crop</Text>
                  <TouchableOpacity
                    style={styles.modalCloseBtn}
                    onPress={closeCropModal}
                  >
                    <Ionicons
                      name="close"
                      size={20}
                      color={Colors.light.text}
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.modalBreadcrumb} numberOfLines={1}>
                  {selectedNiche}
                  {" › "}
                  {selectedCategory}
                  {selectedVariety ? ` › ${selectedVariety}` : ""}
                </Text>

                {/* Step tabs */}
                <View style={styles.stepTabsRow}>
                  {STEPS.map((step, idx) => {
                    const stepOrder = ["niche", "category", "variety"];
                    const isActive = modalStep === step.key;
                    const isDone =
                      stepOrder.indexOf(step.key) <
                      stepOrder.indexOf(modalStep);
                    return (
                      <TouchableOpacity
                        key={step.key}
                        disabled={!isDone && !isActive}
                        onPress={() => goToStep(step.key)}
                        style={[
                          styles.stepTab,
                          isActive ? styles.stepTabActive : null,
                        ]}
                      >
                        <View
                          style={[
                            styles.stepTabDot,
                            (isActive || isDone) && styles.stepTabDotDone,
                          ]}
                        >
                          {isDone ? (
                            <Ionicons
                              name="checkmark"
                              size={11}
                              color="#FFFFFF"
                            />
                          ) : (
                            <Text style={styles.stepTabDotText}>
                              {idx + 1}
                            </Text>
                          )}
                        </View>
                        <Text
                          style={[
                            styles.stepTabLabel,
                            isActive ? styles.stepTabLabelActive : null,
                          ]}
                        >
                          {step.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={styles.modalSearchContainer}>
                  <Ionicons
                    name="search"
                    size={16}
                    color={Colors.light.textSecondary}
                  />
                  <TextInput
                    style={styles.modalSearchInput}
                    placeholder={`Filter ${STEPS.find(
                      (s) => s.key === modalStep
                    )?.label.toLowerCase()}`}
                    placeholderTextColor="#9CA3AF"
                    value={pickerFilter}
                    onChangeText={setPickerFilter}
                    numberOfLines={1}
                  />
                </View>

                <FlatList
                  data={filteredPickerOptions}
                  keyExtractor={(item) => item.key}
                  keyboardShouldPersistTaps="handled"
                  style={styles.modalList}
                  initialNumToRender={20}
                  windowSize={7}
                  ListEmptyComponent={
                    <Text style={styles.noResultsText}>No matches found</Text>
                  }
                  renderItem={({ item }) => {
                    const isSelected = selectedPickerValue === item.key;
                    return (
                      <TouchableOpacity
                        style={[
                          styles.modalOptionRow,
                          isSelected ? styles.modalOptionRowSelected : null,
                        ]}
                        onPress={() => handlePickerSelect(item.key)}
                      >
                        {modalStep === "niche" ? (
                          <View
                            style={[
                              styles.modalOptionIconCircle,
                              {
                                backgroundColor: (
                                  NICHE_STYLE[item.key] || DEFAULT_NICHE_STYLE
                                ).bg,
                              },
                            ]}
                          >
                            <Ionicons
                              name={
                                (NICHE_STYLE[item.key] || DEFAULT_NICHE_STYLE)
                                  .icon
                              }
                              size={16}
                              color={
                                (NICHE_STYLE[item.key] || DEFAULT_NICHE_STYLE)
                                  .color
                              }
                            />
                          </View>
                        ) : null}
                        <View style={{ flex: 1 }}>
                          <Text
                            style={[
                              styles.modalOptionTitle,
                              isSelected
                                ? styles.modalOptionTitleSelected
                                : null,
                            ]}
                          >
                            {item.title}
                          </Text>
                          {item.subtitle ? (
                            <Text style={styles.modalOptionSubtitle}>
                              {item.subtitle}
                            </Text>
                          ) : null}
                        </View>
                        {isSelected ? (
                          <Ionicons
                            name="checkmark-circle"
                            size={20}
                            color={Colors.light.primary}
                          />
                        ) : (
                          <Ionicons
                            name="chevron-forward"
                            size={16}
                            color="#D1D5DB"
                          />
                        )}
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            </View>
          </Modal>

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
                  selectedSeason === season ? styles.selectorBtnActive : null,
                ]}
                onPress={() => setSelectedSeason(season)}
              >
                <Text
                  style={[
                    styles.selectorBtnText,
                    selectedSeason === season
                      ? styles.selectorBtnTextActive
                      : null,
                  ]}
                >
                  {season}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.helperText}>
            Auto-detected from sowing month:{" "}
            <Text style={{ fontWeight: "700" }}>
              {selectedSeason.toUpperCase()}
            </Text>{" "}
            -{" "}
            {selectedSeason === "Kharif"
              ? "Jun-Oct (monsoon)"
              : selectedSeason === "Rabi"
                ? "Nov-Apr (winter)"
                : "May-Jun (summer)"}
          </Text>

          {/* Sowing in (days from today) */}
          <Text style={styles.label}>Sowing in (days from today)</Text>
          <View style={styles.stepperContainer}>
            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => setSowingDays((prev) => Math.max(0, prev - 1))}
            >
              <Ionicons name="remove" size={20} color={Colors.light.text} />
            </TouchableOpacity>
            <Text style={styles.stepperValue}>{sowingDays} days</Text>
            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => setSowingDays((prev) => prev + 1)}
            >
              <Ionicons name="add" size={20} color={Colors.light.text} />
            </TouchableOpacity>
          </View>

          {/* Growth period (days) */}
          <Text style={styles.label}>Growth period (days)</Text>
          <View style={styles.stepperContainer}>
            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => setGrowthPeriod((prev) => Math.max(10, prev - 5))}
            >
              <Ionicons name="remove" size={20} color={Colors.light.text} />
            </TouchableOpacity>
            <Text style={styles.stepperValue}>{growthPeriod} days</Text>
            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => setGrowthPeriod((prev) => prev + 5)}
            >
              <Ionicons name="add" size={20} color={Colors.light.text} />
            </TouchableOpacity>
          </View>
          <Text style={styles.helperText}>
            Harvest expected around{" "}
            <Text style={{ fontWeight: "700", color: Colors.light.primary }}>
              {harvestDateStr}
            </Text>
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
                  status === s ? styles.statusBtnActive : null,
                ]}
                onPress={() => setStatus(s)}
              >
                <Text
                  style={[
                    styles.statusBtnText,
                    status === s ? styles.statusBtnTextActive : null,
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
            <Ionicons
              name="checkmark"
              size={20}
              color="#FFFFFF"
              style={styles.saveBtnIcon}
            />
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 8,
    marginTop: 16,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    gap: 8,
    overflow: "hidden",
  },
  searchInput: {
    flex: 1,
    height: "100%",
    paddingVertical: 0,
    fontSize: 14,
    color: Colors.light.text,
    textAlignVertical: "center",
    includeFontPadding: false,
  },
  searchResults: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    marginTop: 8,
    overflow: "hidden",
  },
  noResultsText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    padding: 16,
    textAlign: "center",
  },
  searchResultRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  searchResultTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.light.text,
  },
  searchResultSub: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  cropSummaryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  cropSummaryIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
  },
  cropSummaryNiche: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.light.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  cropSummaryName: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.light.text,
  },
  cropSummaryScientific: {
    fontSize: 11,
    fontStyle: "italic",
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  cropSummaryChangeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  cropSummaryChangeText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.light.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  modalOverlayTouchable: {
    flex: 1,
  },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 24,
    maxHeight: "80%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  modalDragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E7EB",
    alignSelf: "center",
    marginBottom: 14,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: Colors.light.text,
  },
  modalCloseBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBreadcrumb: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 14,
  },
  stepTabsRow: {
    flexDirection: "row",
    marginBottom: 14,
  },
  stepTab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6,
    borderBottomWidth: 2,
    borderBottomColor: "#E5E7EB",
    gap: 4,
  },
  stepTabActive: {
    borderBottomColor: Colors.light.primary,
  },
  stepTabDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  stepTabDotDone: {
    backgroundColor: Colors.light.primary,
  },
  stepTabDotText: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.light.textSecondary,
  },
  stepTabLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.light.textSecondary,
  },
  stepTabLabelActive: {
    color: Colors.light.primary,
    fontWeight: "700",
  },
  modalSearchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    gap: 8,
    marginBottom: 8,
  },
  modalSearchInput: {
    flex: 1,
    height: "100%",
    paddingVertical: 0,
    fontSize: 14,
    color: Colors.light.text,
    textAlignVertical: "center",
    includeFontPadding: false,
  },
  modalList: {
    marginTop: 4,
  },
  modalOptionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    gap: 10,
  },
  modalOptionRowSelected: {
    backgroundColor: Colors.light.primaryLight,
  },
  modalOptionIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  modalOptionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
  },
  modalOptionTitleSelected: {
    color: Colors.light.primary,
    fontWeight: "700",
  },
  modalOptionSubtitle: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  selectionRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
    marginBottom: 8,
  },
  selectorBtn: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    minWidth: 70,
    alignItems: "center",
  },
  selectorBtnActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  selectorBtnText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    fontWeight: "600",
  },
  selectorBtnTextActive: {
    color: "#FFFFFF",
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    fontSize: 15,
    color: Colors.light.text,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
    textAlignVertical: "top",
  },
  helperText: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginTop: 6,
  },
  stepperContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    height: 52,
    width: "100%",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  stepperBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  stepperValue: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.light.text,
  },
  economicsRow: {
    flexDirection: "row",
    gap: 12,
  },
  econInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
  },
  currencySymbol: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    marginRight: 6,
    fontWeight: "500",
  },
  econInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.light.text,
  },
  statusRow: {
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
  },
  statusBtn: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  statusBtnActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  statusBtnText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontWeight: "600",
  },
  statusBtnTextActive: {
    color: "#FFFFFF",
  },
  saveBtn: {
    backgroundColor: Colors.light.primary,
    height: 56,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  saveBtnIcon: {
    marginRight: 8,
  },
});
