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
  Modal,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

/*--CODE ATTRIBUTION--*/
/*--TITLE: TypeScript Object Types--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/typescript/typescript_object_types.php--*/


// ==================== TYPES ====================//
type SignUpNavProp = StackNavigationProp<RootStackParamList, 'SignUp'>;// Navigation prop type for SignUp screen

interface Props {// Props interface for SignUpScreen component
  navigation: SignUpNavProp;
}// Navigation prop from React Navigation

interface CustomAlertProps {// Props interface for CustomAlert component
  visible: boolean;// Visibility of the alert
  title: string;// Title of the alert
  message: string;// Message of the alert
  onClose: () => void;// Callback function to close the alert
  type?: 'error' | 'success';// Type of the alert
}
/*--CODE ATTRIBUTION--*/
/*--TITLE: React Components--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/react/react_components.asp--*/

// ==================== CUSTOM ALERT COMPONENT ====================//
const CustomAlert: React.FC<CustomAlertProps> = ({ // Destructuring props
  visible, // Visibility of the alert
  title, // Title of the alert
  message, // Message of the alert
  onClose, // Callback function to close the alert
  type = 'error' // Type of the alert
}) => {
  const [scaleAnim] = useState(new Animated.Value(0));
  /*--CODE ATTRIBUTION--*/
  /*--TITLE: React useEffect Hook--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_useeffect.asp--*/ 

  React.useEffect(() => {// Animation effect when alert visibility changes
    if (visible) {// If alert is visible
      Animated.spring(scaleAnim, {// Spring animation for scaling
        toValue: 1,// Scale to original size
        tension: 50,// Spring tension
        friction: 7,// Spring friction
        useNativeDriver: true,// Use native driver for better performance
      }).start();
    } else {
      scaleAnim.setValue(0);// Reset scale when alert is not visible
    }
  }, [visible]);// Dependency array to trigger effect on visibility change
    /*--CODE ATTRIBUTION--*/
  /*--TITLE: TypeScript Functions--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/typescript/typescript_functions.php--*/

  const getIconName = () => {// Function to get icon name based on alert type
    return type === 'error' ? 'close-circle' : 'checkmark-circle';
  };
    /*--CODE ATTRIBUTION--*/
  /*--TITLE: React Conditional Rendering--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_conditional_rendering.asp--*/

  const getIconColor = () => {// Function to get icon color based on alert type
    return type === 'error' ? '#ff4757' : '#00b6b2';
  };

  return (// Render the modal alert
    <Modal// Modal component for alert
      transparent// Transparent background
      visible={visible}// Visibility controlled by prop
      animationType="fade"// Fade animation
      onRequestClose={onClose}// Close callback
    >
      <View style={styles.alertOverlay}>
        <Animated.View 
          style={[
            styles.alertContainer,
            {
              transform: [{ scale: scaleAnim }]// Scale animation
            }
          ]}
        >
          <View style={[styles.alertIconContainer, { backgroundColor: getIconColor() + '15' }]}>
            <Ionicons name={getIconName()} size={50} color={getIconColor()} />
          </View>
          
          <Text style={styles.alertTitle}>{title}</Text>
          <Text style={styles.alertMessage}>{message}</Text>
          
          <TouchableOpacity 
            style={[styles.alertButton, { backgroundColor: getIconColor() }]}// Button style based on alert type
            onPress={onClose}// Close alert on press
            activeOpacity={0.8}// Touchable opacity effect
          >
            <Text style={styles.alertButtonText}>OK</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

// ==================== MAIN COMPONENT ====================//
export default function SignUpScreen({ navigation }: Props) {// Destructuring navigation prop
    /*--CODE ATTRIBUTION--*
  /*--TITLE: React useState Hook--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_usestate.asp--*/
  // ==================== STATE ====================// 
  const [fullName, setFullName] = useState('');// State for full name input
  const [email, setEmail] = useState('');// State for email input
  const [phone, setPhone] = useState('');// State for phone input
  const [password, setPassword] = useState('');// State for password input
  const [confirmPassword, setConfirmPassword] = useState('');// State for confirm password input
  const [showPassword, setShowPassword] = useState(false);// State for showing password
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);// State for showing confirm password

  // Custom alert state
  const [alertVisible, setAlertVisible] = useState(false);// State for alert visibility
  const [alertTitle, setAlertTitle] = useState('');// State for alert title
  const [alertMessage, setAlertMessage] = useState('');// State for alert message
  const [alertType, setAlertType] = useState<'error' | 'success'>('error');// State for alert type

  // Custom alert function
  const showAlert = (title: string, message: string, type: 'error' | 'success' = 'error') => {// Function to show custom alert
    setAlertTitle(title);// Set alert title
    setAlertMessage(message);// Set alert message
    setAlertType(type);// Set alert type
    setAlertVisible(true);// Show alert
  };
    /*--CODE ATTRIBUTION--*/
  /*--TITLE: TypeScript Basic Types--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/typescript/typescript_simple_types.php--*/

  // ==================== HANDLERS ====================//
  const handleSignUp = () => {// Handler for sign up button press
    // Basic validation
    if (!fullName || !email || !phone || !password || !confirmPassword) {// Check for empty fields
      showAlert('Oops!', 'Please fill in all fields to continue');//  Show alert for missing fields
      return;
    }

    if (password !== confirmPassword) {// Check for password match
      showAlert('Password Mismatch', 'The passwords you entered do not match');
      return;
    }

    if (password.length < 6) {// Check for password strength
      showAlert('Weak Password', 'Password must be at least 6 characters long');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;// Simple email regex
    if (!emailRegex.test(email)) {
      showAlert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    // Phone validation (exactly 10 digits)
    const digitsOnly = phone.replace(/\D/g, '');// Remove non-digit characters
    if (digitsOnly.length !== 10) {
      showAlert('Invalid Phone', 'Please enter a valid 10-digit phone number');
      return;
    }

    // If all validation passes, navigate to congratulations screen
    navigation.replace('Congratulations', undefined);// Navigate to Congratulations screen
  };

  // ==================== RENDER ====================//
  return (// Render the sign up screen
    <KeyboardAvoidingView
      style={styles.container}// Main container style
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}// Keyboard avoiding behavior
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}// Scroll content style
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
                style={styles.input}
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

      {/* Custom Alert */}
      <CustomAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        type={alertType}
        onClose={() => setAlertVisible(false)}
      />
    </KeyboardAvoidingView>
  );
}
/*--CODE ATTRIBUTION--*/
/*--TITLE: React CSS Styling--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/react/react_css.asp--*/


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
  // Custom Alert Styles
  alertOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  alertContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  alertIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  alertTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  alertMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
  },
  alertButton: {
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 10,
    minWidth: 120,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  alertButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});