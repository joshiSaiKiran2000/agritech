import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View, 
  KeyboardAvoidingView, 
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  ActivityIndicator,
  Modal
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FileState {
  name: string;
  uploading: boolean;
}

export default function FarmerRegistrationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { phoneNumber, login } = useApp();
  const prefilledName = typeof params.name === 'string' ? params.name : '';

  // Form Fields
  const [name, setName] = useState(prefilledName);
  const [surname, setSurname] = useState('');
  const [dob, setDob] = useState('');
  const [address, setAddress] = useState('');
  const [fpoDetails, setFpoDetails] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [bankDetails, setBankDetails] = useState('');
  const [pan, setPan] = useState('');

  // File Upload States
  const [memberCard, setMemberCard] = useState<FileState>({ name: '', uploading: false });
  const [aadhaarDoc, setAadhaarDoc] = useState<FileState>({ name: '', uploading: false });
  const [bankStatementDoc, setBankStatementDoc] = useState<FileState>({ name: '', uploading: false });
  const [panDoc, setPanDoc] = useState<FileState>({ name: '', uploading: false });

  // Error States
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  // Success Modal
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // File Upload Simulator
  const simulateUpload = (field: 'memberCard' | 'aadhaarDoc' | 'bankStatementDoc' | 'panDoc', defaultName: string) => {
    // Clear any previous error for this field
    setErrors(prev => ({ ...prev, [field]: '' }));

    // Set uploading state
    const setter = field === 'memberCard' ? setMemberCard :
                   field === 'aadhaarDoc' ? setAadhaarDoc :
                   field === 'bankStatementDoc' ? setBankStatementDoc : setPanDoc;

    setter({ name: '', uploading: true });

    setTimeout(() => {
      setter({ name: defaultName, uploading: false });
    }, 1500);
  };

  const handleRemoveFile = (field: 'memberCard' | 'aadhaarDoc' | 'bankStatementDoc' | 'panDoc') => {
    const setter = field === 'memberCard' ? setMemberCard :
                   field === 'aadhaarDoc' ? setAadhaarDoc :
                   field === 'bankStatementDoc' ? setBankStatementDoc : setPanDoc;
    setter({ name: '', uploading: false });
  };

  // Submit Handler
  const handleSubmit = () => {
    const newErrors: { [key: string]: string } = {};

    // Validate fields
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!surname.trim()) newErrors.surname = 'Surname is required';
    
    // Validate DOB format (simple check)
    if (!dob.trim()) {
      newErrors.dob = 'Date of birth is required';
    } else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dob)) {
      newErrors.dob = 'Use format DD/MM/YYYY';
    }

    if (!address.trim()) newErrors.address = 'Address is required';
    
    // Validate Aadhaar (12 digits)
    if (!aadhaarNumber.trim()) {
      newErrors.aadhaarNumber = 'Aadhaar number is required';
    } else if (aadhaarNumber.replace(/\s/g, '').length !== 12) {
      newErrors.aadhaarNumber = 'Aadhaar must be 12 digits';
    }

    if (!aadhaarDoc.name) {
      newErrors.aadhaarDoc = 'Aadhaar document upload is required';
    }

    if (!bankDetails.trim()) {
      newErrors.bankDetails = 'Bank Statement Details are required';
    }

    if (!bankStatementDoc.name) {
      newErrors.bankStatementDoc = 'Bank statement document is required';
    }

    // PAN validation if entered
    if (pan.trim() && pan.trim().length !== 10) {
      newErrors.pan = 'PAN must be 10 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to top or show alert
      return;
    }

    // Success! Show modal
    setShowSuccessModal(true);
  };

  const handleModalConfirm = () => {
    setShowSuccessModal(false);
    // Log the newly registered farmer in and go straight to the home screen
    login(phoneNumber, `${name.trim()} ${surname.trim()}`.trim(), 'Farmer');
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Farmer Registration</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.sectionSubtitle}>Please fill in the compulsory details to complete your verification.</Text>

          {/* Name Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name <Text style={styles.requiredStar}>*</Text></Text>
            <View style={[styles.inputContainer, errors.name ? styles.inputError : null]}>
              <TextInput 
                style={styles.input} 
                value={name} 
                onChangeText={(text) => {
                  setName(text);
                  if (text.trim()) setErrors(prev => ({ ...prev, name: '' }));
                }}
                placeholder="Enter name"
                placeholderTextColor="#9CA3AF"
              />
            </View>
            {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
          </View>

          {/* Surname Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Surname <Text style={styles.requiredStar}>*</Text></Text>
            <View style={[styles.inputContainer, errors.surname ? styles.inputError : null]}>
              <TextInput 
                style={styles.input} 
                value={surname} 
                onChangeText={(text) => {
                  setSurname(text);
                  if (text.trim()) setErrors(prev => ({ ...prev, surname: '' }));
                }}
                placeholder="Enter surname"
                placeholderTextColor="#9CA3AF"
              />
            </View>
            {errors.surname ? <Text style={styles.errorText}>{errors.surname}</Text> : null}
          </View>

          {/* DOB Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Date of Birth <Text style={styles.requiredStar}>*</Text></Text>
            <View style={[styles.inputContainer, errors.dob ? styles.inputError : null]}>
              <TextInput 
                style={styles.input} 
                value={dob} 
                onChangeText={(text) => {
                  // Basic automatic slash formatter for DD/MM/YYYY
                  let cleaned = text.replace(/[^0-9]/g, '');
                  if (cleaned.length >= 5) {
                    cleaned = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(4, 8)}`;
                  } else if (cleaned.length >= 3) {
                    cleaned = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
                  }
                  setDob(cleaned);
                  if (cleaned.trim()) setErrors(prev => ({ ...prev, dob: '' }));
                }}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                maxLength={10}
              />
            </View>
            {errors.dob ? <Text style={styles.errorText}>{errors.dob}</Text> : null}
          </View>

          {/* Address Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Address <Text style={styles.requiredStar}>*</Text></Text>
            <View style={[styles.inputContainer, styles.textAreaContainer, errors.address ? styles.inputError : null]}>
              <TextInput 
                style={[styles.input, styles.textArea]} 
                value={address} 
                onChangeText={(text) => {
                  setAddress(text);
                  if (text.trim()) setErrors(prev => ({ ...prev, address: '' }));
                }}
                placeholder="Enter complete address"
                placeholderTextColor="#9CA3AF"
                multiline
                numberOfLines={3}
              />
            </View>
            {errors.address ? <Text style={styles.errorText}>{errors.address}</Text> : null}
          </View>

          {/* Member of FPO / Society details */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Member of FPO/ Society details <Text style={styles.optionalText}>(Optional)</Text></Text>
            <View style={styles.inputContainer}>
              <TextInput 
                style={styles.input} 
                value={fpoDetails} 
                onChangeText={setFpoDetails}
                placeholder="Enter FPO or Society name"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          {/* Upload member card */}
          {renderUploadItem(
            'Upload member card',
            'memberCard',
            memberCard,
            'member_card.png',
            false,
            'Optional'
          )}

          {/* Aadhaar Number */}
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Aadhaar Number <Text style={styles.requiredStar}>*</Text></Text>
              <Text style={styles.tagLabel}>Identity Proof</Text>
            </View>
            <View style={[styles.inputContainer, errors.aadhaarNumber ? styles.inputError : null]}>
              <TextInput 
                style={styles.input} 
                value={aadhaarNumber} 
                onChangeText={(text) => {
                  const cleaned = text.replace(/[^0-9]/g, '');
                  setAadhaarNumber(cleaned);
                  if (cleaned.trim()) setErrors(prev => ({ ...prev, aadhaarNumber: '' }));
                }}
                placeholder="Enter 12-digit Aadhaar number"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                maxLength={12}
              />
            </View>
            {errors.aadhaarNumber ? <Text style={styles.errorText}>{errors.aadhaarNumber}</Text> : null}
          </View>

          {/* Upload Aadhaar */}
          {renderUploadItem(
            'Upload Aadhaar',
            'aadhaarDoc',
            aadhaarDoc,
            'aadhaar_card.pdf',
            true,
            'Identity Proof'
          )}

          {/* Bank Statement Details */}
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Bank Details / Statement info <Text style={styles.requiredStar}>*</Text></Text>
              <Text style={styles.tagLabel}>Address Proof</Text>
            </View>
            <View style={[styles.inputContainer, errors.bankDetails ? styles.inputError : null]}>
              <TextInput 
                style={styles.input} 
                value={bankDetails} 
                onChangeText={(text) => {
                  setBankDetails(text);
                  if (text.trim()) setErrors(prev => ({ ...prev, bankDetails: '' }));
                }}
                placeholder="Enter bank name or account details"
                placeholderTextColor="#9CA3AF"
              />
            </View>
            {errors.bankDetails ? <Text style={styles.errorText}>{errors.bankDetails}</Text> : null}
          </View>

          {/* Upload Bank Statement */}
          {renderUploadItem(
            'Upload Bank Statement',
            'bankStatementDoc',
            bankStatementDoc,
            'bank_statement.pdf',
            true,
            'Address Proof'
          )}

          {/* PAN */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>PAN <Text style={styles.optionalText}>(Optional)</Text></Text>
            <View style={[styles.inputContainer, errors.pan ? styles.inputError : null]}>
              <TextInput 
                style={styles.input} 
                value={pan} 
                onChangeText={(text) => {
                  setPan(text.toUpperCase());
                  if (text.trim()) setErrors(prev => ({ ...prev, pan: '' }));
                }}
                placeholder="Enter 10-char PAN"
                placeholderTextColor="#9CA3AF"
                maxLength={10}
                autoCapitalize="characters"
              />
            </View>
            {errors.pan ? <Text style={styles.errorText}>{errors.pan}</Text> : null}
          </View>

          {/* Upload PAN */}
          {renderUploadItem(
            'Upload PAN',
            'panDoc',
            panDoc,
            'pan_card.pdf',
            false,
            'Optional'
          )}

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.8}>
            <Ionicons name="checkmark-done-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.submitBtnText}>Submit & Create Account</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.successIconCircle}>
              <Ionicons name="checkmark-circle" size={64} color="#059669" />
            </View>
            <Text style={styles.modalTitle}>Account Created!</Text>
            <Text style={styles.modalSubtitle}>
              Your farmer profile has been registered successfully.
            </Text>
            <TouchableOpacity style={styles.modalBtn} onPress={handleModalConfirm}>
              <Text style={styles.modalBtnText}>Proceed to Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );

  // Helper render method for Upload Document box
  function renderUploadItem(
    label: string, 
    field: 'memberCard' | 'aadhaarDoc' | 'bankStatementDoc' | 'panDoc', 
    fileState: FileState, 
    defaultFileName: string,
    required: boolean,
    tagText?: string
  ) {
    const hasError = errors[field];
    return (
      <View style={styles.inputGroup}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>
            {label} {required && <Text style={styles.requiredStar}>*</Text>}
          </Text>
          {tagText && <Text style={styles.tagLabel}>{tagText}</Text>}
        </View>

        {fileState.name ? (
          <View style={styles.fileBox}>
            <View style={styles.fileBoxLeft}>
              <Ionicons name="document-attach" size={22} color={Colors.light.primary} />
              <Text style={styles.fileNameText} numberOfLines={1}>{fileState.name}</Text>
            </View>
            <TouchableOpacity onPress={() => handleRemoveFile(field)}>
              <Ionicons name="trash" size={20} color={Colors.light.accent} />
            </TouchableOpacity>
          </View>
        ) : fileState.uploading ? (
          <View style={styles.uploadingBox}>
            <ActivityIndicator size="small" color={Colors.light.primary} />
            <Text style={styles.uploadingText}>Uploading document...</Text>
          </View>
        ) : (
          <TouchableOpacity 
            style={[styles.uploadBox, hasError ? styles.uploadBoxError : null]} 
            onPress={() => simulateUpload(field, defaultFileName)}
            activeOpacity={0.7}
          >
            <Ionicons name="cloud-upload" size={24} color={Colors.light.primary} />
            <Text style={styles.uploadBoxText}>Upload Document File</Text>
          </TouchableOpacity>
        )}
        {hasError ? <Text style={styles.errorText}>{hasError}</Text> : null}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  container: {
    flex: 1,
  },
  headerContainer: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EAEFEA',
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.light.text,
  },
  scrollContent: {
    padding: 20,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginBottom: 20,
    lineHeight: 18,
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 6,
  },
  requiredStar: {
    color: Colors.light.accent,
  },
  optionalText: {
    fontSize: 11,
    fontWeight: 'normal',
    color: Colors.light.textSecondary,
  },
  tagLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.light.primary,
    backgroundColor: Colors.light.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  inputContainer: {
    height: 48,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  textAreaContainer: {
    height: 80,
    paddingVertical: 6,
  },
  input: {
    fontSize: 15,
    color: Colors.light.text,
    height: '100%',
  },
  textArea: {
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: Colors.light.accent,
  },
  errorText: {
    color: Colors.light.accent,
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  uploadBox: {
    height: 64,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  uploadBoxError: {
    borderColor: Colors.light.accent,
    backgroundColor: '#FDF2F2',
  },
  uploadBoxText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  uploadingBox: {
    height: 64,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  uploadingText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  fileBox: {
    height: 56,
    borderWidth: 1.5,
    borderColor: '#D2E2D4',
    borderRadius: 12,
    backgroundColor: '#F0FDF4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  fileBoxLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 0.9,
  },
  fileNameText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  submitBtn: {
    backgroundColor: Colors.light.primary,
    height: 50,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 40,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
  },
  successIconCircle: {
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.light.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
  },
  modalBtn: {
    backgroundColor: '#059669',
    height: 48,
    borderRadius: 10,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
