import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';


//Code Attribution
//Title: TypeScript Object Types
//Author: W3Schools
//Date: 18 October 2025
//Version: Not specified
//Availability: https://www.w3schools.com/typescript/typescript_object_types.php

// ==================== TYPES ====================//
type SignUpNavProp = StackNavigationProp<RootStackParamList, 'SignUp'>;

interface Props {
  navigation: SignUpNavProp;
}
 
//Code Attribution
//Title: TypeScript Simple Types
//Author: W3Schools
//Date: 18 October 2025
//Version: Not specified
//Availability: https://www.w3schools.com/typescript/typescript_simple_types.php

// ==================== MAIN COMPONENT ====================//
export default function SignUpScreen({ navigation }: Props) {
 // ==================== STATE ====================// 
  const [fullName, setFullName] = useState('');// State for full name input
  const [email, setEmail] = useState('');// State for email input
  const [phone, setPhone] = useState('');// State for phone input
  const [password, setPassword] = useState('');// State for password input
  const [confirmPassword, setConfirmPassword] = useState('');// State for confirm password input
  const [showPassword, setShowPassword] = useState(false);// State for showing password
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);// State for showing confirm password
 
  //Code Attribution
  //Title: TypeScript Functions
  //Author: W3Schools
  //Date: 18 October 2025
  //Version: Not specified
  //Availability: https://www.w3schools.com/typescript/typescript_functions.php

  // ==================== HANDLERS ====================//
  const handleSignUp = () => {// Function to handle sign up button press
    // Basic validation
    if (!fullName || !email || !phone || !password || !confirmPassword) {// Check for empty fields
      Alert.alert('Error', 'Please fill in all fields');// Show alert if any field is empty
      return;// Exit function
    }

    if (password !== confirmPassword) {// Check if passwords match
      Alert.alert('Error', 'Passwords do not match');// Show alert if passwords do not match
      return;// Exit function
    }

    if (password.length < 6) {// Check for password length
      Alert.alert('Error', 'Password must be at least 6 characters');// Show alert if password is too short
      return;// Exit function
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;// Simple regex for email validation
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');// Show alert if email is invalid
      return;// Exit function
    }

    // Phone validation (exactly 10 digits)
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');// Show alert if phone number is invalid
      return;// Exit function
      
    }

    // If all validation passes, navigate to congratulations screen
    navigation.replace('Congratulations', undefined);
  };
  // ==================== RENDER ====================//
  return (// Main container
    <KeyboardAvoidingView// Keyboard avoiding view for better input handling
      style={styles.container}// Full screen container
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}// Keyboard behavior based on platform
    >
      <ScrollView// Scroll view for form content
        showsVerticalScrollIndicator={false}// Hide vertical scroll indicator
        contentContainerStyle={styles.scrollContent}// Scroll content styling
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Account</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Welcome Text */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Join Us Today!</Text>
          <Text style={styles.welcomeSubtitle}>
            Sign up to unlock your potential and start learning
          </Text>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          {/* Full Name Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color="#888" style={styles.inputIcon} />
              <TextInput
                style={styles.input}// Full name input field
                placeholder="Enter your full name"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color="#888" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Phone Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="call-outline" size={20} color="#888" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your phone number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#888" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Create a password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color="#888"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Confirm Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color="#888" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color="#888"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Terms and Conditions */}
          <Text style={styles.termsText}>
            By signing up, you agree to our{' '}
            <Text style={styles.linkText}>Terms & Conditions</Text> and{' '}
            <Text style={styles.linkText}>Privacy Policy</Text>
          </Text>

          {/* Already have account */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
// ==================== STYLES ====================//
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#fff',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 40,
  },
  welcomeContainer: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: '#fff',
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  eyeIcon: {
    padding: 5,
  },
  signUpButton: {
    backgroundColor: '#00b6b2',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  signUpButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  termsText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  linkText: {
    color: '#00b6b2',
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#666',
  },
  loginLink: {
    fontSize: 14,
    color: '#00b6b2',
    fontWeight: 'bold',
  },
});