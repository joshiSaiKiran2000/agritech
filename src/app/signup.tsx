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
  Dimensions,
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const ROLES = [
  { id: 'Farmer', title: 'Farmer', description: 'Plan crops, share with village', icon: 'leaf' },
  { id: 'Village Admin', title: 'Village Admin', description: 'Approve, announce, moderate', icon: 'shield-checkmark' },
  { id: 'FPO Admin', title: 'FPO Admin', description: 'Coordinate across villages', icon: 'business' },
  { id: 'Buyer', title: 'Buyer', description: 'Post demand, procure crops', icon: 'cart' },
  { id: 'Vendor', title: 'Vendor', description: 'Sell seeds, inputs, equipment', icon: 'storefront' },
  { id: 'Gov. Officer', title: 'Gov. Officer', description: 'Advisories, district reports', icon: 'flag' },
  { id: 'Machinery', title: 'Machinery Owner', description: 'Rent tractors, harvesters', icon: 'construct' },
  { id: 'Insurance', title: 'Insurance Provider', description: 'Approve & settle crop claims', icon: 'shield' },
  { id: 'Bank', title: 'Bank Representative', description: 'Approve & disburse crop loans', icon: 'card' },
] as const;

export default function SignupScreen() {
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState<'Farmer' | 'Village Admin' | 'FPO Admin' | 'Buyer' | 'Vendor' | 'Gov. Officer' | 'Machinery' | 'Insurance' | 'Bank'>('Farmer');
  const [error, setError] = useState('');
  const router = useRouter();
  const { phoneNumber, login } = useApp();

  const handleCreateAccount = () => {
    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    setError('');
    
    if (selectedRole === 'Farmer') {
      // Redirect Farmer to secondary registration form
      router.push(`/farmer-registration?name=${encodeURIComponent(fullName.trim())}`);
    } else {
      // Log in other roles directly
      login(phoneNumber, fullName.trim(), selectedRole);
      router.replace('/(tabs)/home');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.container}
        >
          <View style={styles.content}>
            <ScrollView 
              showsVerticalScrollIndicator={false}
              style={{ flex: 1 }}
              contentContainerStyle={{ paddingBottom: 16 }}
            >
              {/* Header */}
              <View style={styles.headerContainer}>
                <Text style={styles.title}>Complete signup</Text>
                <Text style={styles.subtitle}>
                  Tell us who you are so we can personalise your KrishiSetu experience.
                </Text>
              </View>

              {/* Input Name */}
              <View style={styles.inputSection}>
                <Text style={styles.label}>Full name</Text>
                <View style={[styles.inputContainer, error ? styles.inputError : null]}>
                  <TextInput
                    style={styles.input}
                    placeholder="Your full name"
                    placeholderTextColor="#9CA3AF"
                    value={fullName}
                    onChangeText={(text) => {
                      setFullName(text);
                      if (text.trim().length > 0) {
                        setError('');
                      }
                    }}
                    autoFocus={false}
                    autoCapitalize="words"
                  />
                </View>
                {error ? <Text style={styles.errorText}>{error}</Text> : null}
              </View>

              {/* Role Grid Section */}
              <View style={styles.roleSection}>
                <Text style={styles.sectionHeading}>I am a...</Text>
                <View style={styles.grid}>
                  {ROLES.map((role) => {
                    const isSelected = selectedRole === role.id;
                    return (
                      <TouchableOpacity
                        key={role.id}
                        style={[
                          styles.card,
                          isSelected ? styles.cardSelected : null
                        ]}
                        onPress={() => setSelectedRole(role.id)}
                        activeOpacity={0.8}
                      >
                        <View style={[
                          styles.iconContainer,
                          isSelected ? styles.iconContainerSelected : null
                        ]}>
                          <Ionicons 
                            name={role.icon as any} 
                            size={18} 
                            color={isSelected ? '#FFFFFF' : Colors.light.primary} 
                          />
                        </View>
                        <View>
                          <Text style={styles.cardTitle}>{role.title}</Text>
                          <Text style={styles.cardDesc} numberOfLines={2}>{role.description}</Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </ScrollView>

            {/* Create Account Button */}
            <TouchableOpacity 
              style={[styles.button, { marginTop: 10 }]}
              onPress={handleCreateAccount}
              activeOpacity={0.9}
            >
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={styles.buttonIcon} />
              <Text style={styles.buttonText}>Create account</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  headerContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.light.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  inputSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 6,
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
  inputError: {
    borderColor: Colors.light.accent,
  },
  input: {
    fontSize: 15,
    color: Colors.light.text,
    height: '100%',
  },
  errorText: {
    color: Colors.light.accent,
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  roleSection: {
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.light.text,
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    width: (width - 48 - 10) / 2, // Subtracting horizontal padding (24*2=48) and single gap between columns (10)
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    padding: 12,
    height: 108,
    justifyContent: 'space-between',
  },
  cardSelected: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primaryLight,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainerSelected: {
    backgroundColor: Colors.light.primary,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
    marginTop: 2,
  },
  cardDesc: {
    fontSize: 10.5,
    color: Colors.light.textSecondary,
    marginTop: 2,
    lineHeight: 13,
  },
  button: {
    backgroundColor: Colors.light.primary,
    height: 50,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
