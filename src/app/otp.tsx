import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View, 
  KeyboardAvoidingView, 
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OtpScreen() {
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState('');
  const router = useRouter();
  const { phoneNumber, login } = useApp();
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Format mobile number for display (e.g. +91 ******4321)
  const formatPhone = (num: string) => {
    if (!num) return '+91 XXXXX XXXXX';
    return `+91 ${num.slice(0, 5)} ${num.slice(5)}`;
  };

  const handleVerify = () => {
    if (otp.length < 4) {
      setError('Please enter the 4-digit code');
      return;
    }
    setError('');
    // Navigate to signup screen to complete profile details
    router.replace('/signup');
  };

  const handleResend = () => {
    if (timer === 0) {
      setTimer(30);
      setError('');
    }
  };

  // Helper to render individual OTP digit box
  const renderDigitBox = (index: number) => {
    const digit = otp[index] || '';
    const isFocused = otp.length === index;
    return (
      <View 
        key={index} 
        style={[
          styles.digitBox, 
          digit ? styles.digitBoxActive : null,
          isFocused ? styles.digitBoxFocused : null,
          error ? styles.digitBoxError : null
        ]}
      >
        <Text style={styles.digitText}>{digit}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          <View style={styles.content}>
            <View>
              {/* Back button */}
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => router.back()}
              >
                <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
              </TouchableOpacity>

              {/* Headers */}
              <View style={styles.headerContainer}>
                <Text style={styles.title}>Verify Details</Text>
                <Text style={styles.subtitle}>
                  We have sent an OTP to {formatPhone(phoneNumber)}
                </Text>
              </View>

              {/* OTP Input Fields */}
              <TouchableOpacity 
                activeOpacity={1} 
                onPress={() => inputRef.current?.focus()}
                style={styles.otpBoxesContainer}
              >
                {[0, 1, 2, 3].map(renderDigitBox)}
              </TouchableOpacity>

              {/* Hidden text input for capture */}
              <TextInput
                ref={inputRef}
                style={styles.hiddenInput}
                keyboardType="number-pad"
                maxLength={4}
                value={otp}
                onChangeText={(text) => {
                  setOtp(text.replace(/[^0-9]/g, ''));
                  if (text.length === 4) {
                    setError('');
                  }
                }}
                autoFocus
              />

              {error ? <Text style={styles.errorText}>{error}</Text> : null}

              {/* Resend Code Section */}
              <View style={styles.resendContainer}>
                <Text style={styles.resendText}>Didn't receive the OTP? </Text>
                {timer > 0 ? (
                  <Text style={styles.timerText}>Resend in 0:{timer < 10 ? `0${timer}` : timer}</Text>
                ) : (
                  <TouchableOpacity onPress={handleResend}>
                    <Text style={styles.resendLink}>Resend Code</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Verify Button */}
            <View>
              <TouchableOpacity 
                style={styles.button}
                onPress={handleVerify}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>Verify & Proceed</Text>
                <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" style={styles.buttonIcon} />
              </TouchableOpacity>
            </View>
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
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  headerContainer: {
    marginTop: 30,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 8,
    lineHeight: 20,
  },
  otpBoxesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  digitBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 5,
    elevation: 1,
  },
  digitBoxActive: {
    borderColor: '#9CA3AF',
  },
  digitBoxFocused: {
    borderColor: Colors.light.primary,
    borderWidth: 2,
  },
  digitBoxError: {
    borderColor: Colors.light.accent,
  },
  digitText: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.light.text,
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  errorText: {
    color: Colors.light.accent,
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  resendText: {
    color: Colors.light.textSecondary,
    fontSize: 14,
  },
  timerText: {
    color: Colors.light.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  resendLink: {
    color: Colors.light.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    backgroundColor: Colors.light.primary,
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonIcon: {
    marginLeft: 8,
  },
});
