import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import Checkbox from 'expo-checkbox';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

// Code Attribution
// Title: TypeScript Object Types
// Author: W3Schools
// Date: 18 October 2025
// Version: Not specified
// Availability: https://www.w3schools.com/typescript/typescript_object_types.php
// ==================== TYPES ====================//
interface Course {// Course object type
  id: string;// Unique course ID
  title: string;// Course title
  price: number;// Course price
  duration: string;// Course duration
}

// Code Attribution
// Title: TypeScript Arrays
// Author: W3Schools
// Date: 18 October 2025
// Version: Not specified
// Availability: https://www.w3schools.com/typescript/typescript_arrays.php
//===================== DATA ====================//
const courses: Course[] = [// List of available courses
  { id: '1', title: 'First Aid & CPR', price: 1500, duration: '6 months' },// Course 1
  { id: '2', title: 'Life Skills', price: 1500, duration: '6 months' },// Course 2
  { id: '3', title: 'Sewing & Tailoring', price: 1500, duration: '6 months' },// Course 3
  { id: '4', title: 'Landscaping', price: 1500, duration: '6 months' },// Course 4
  { id: '5', title: 'Child Minding', price: 750, duration: '6 weeks' },// Course 5
  { id: '6', title: 'Cooking', price: 750, duration: '6 weeks' },// Course 6
  { id: '7', title: 'Garden Maintenance', price: 750, duration: '6 weeks' },// Course 7
];

//Code Attribution
//Title: TypeScript Simple Types
//Author: W3Schools
//Date: 18 October 2025
//Version: Not specified
//Availability: https://www.w3schools.com/typescript/typescript_simple_types.php
//===================== MAIN COMPONENT ====================//
export default function CalculatorScreen() {// CalculatorScreen component
  //=================== STATES ====================//
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);// Selected course IDs
  const [name, setName] = useState('');// User name
  const [phone, setPhone] = useState('');// User phone number
  const [email, setEmail] = useState('');// User email address
  const [quoteModalVisible, setQuoteModalVisible] = useState(false); // <- added
  const [quoteError, setQuoteError] = useState<string | null>(null); // <- error message state
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();// Navigation prop
  
  //===================== TOGGLE COURSE ====================//
  const toggleCourse = (id: string) => {
    setSelectedCourses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };
//Code Attribution
  //Title: TypeScript Functions
  //Author: W3Schools
  //Date: 18 October 2025
  //Version: Not specified
  //Availability: https://www.w3schools.com/typescript/typescript_functions.php
 //===================== CALCULATIONS ====================//
  const subtotal = selectedCourses.reduce((sum, id) => {// Calculate subtotal of selected courses
    const course = courses.find((c) => c.id === id);// Find course by ID
    return sum + (course ? course.price : 0);// Add course price to sum
  }, 0);

  const discount = selectedCourses.length >= 2 ? subtotal * 0.1 : 0; // 10% bundle discount
  const vat = (subtotal - discount) * 0.15; // 15% VAT
  const total = subtotal - discount + vat;// Final total cost
//===================== RENDER ====================//
  return (
    <KeyboardAvoidingView//Keyboard avoiding view for better input handling
      style={{ flex: 1 }}// Full screen flex
      behavior={Platform.OS === "ios" ? "padding" : "height"}// Behavior based on platform
      keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}// Offset for keyboard
    >
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }} // Add padding to the bottom
      >
        <Text style={styles.mainTitle}>Course Fee</Text>

        {/* Contact Details */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Contact Details</Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {/* Course Fee Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Course Fee</Text>
          <Text style={styles.sectionSubtitle}>Calculate savings with multiple courses</Text>
        </View>

        {/* Course Selection */}
        <Text style={styles.selectTitle}>Select Courses</Text>
        <FlatList
          data={courses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.checkboxContainer}>
              <Checkbox
                value={selectedCourses.includes(item.id)}
                onValueChange={() => toggleCourse(item.id)}
                color={selectedCourses.includes(item.id) ? '#007AFF' : undefined}
              />
              <Text style={styles.courseText}>
                {item.title} ({item.duration})
              </Text>
              <Text style={styles.coursePrice}>R{item.price.toFixed(2)}</Text>
            </View>
          )}
          scrollEnabled={false} // Disable FlatList's scrolling
        />

        {/* Cost Summary */}
        <Text style={styles.selectTitle}>Cost Summary</Text>
        <View style={styles.summaryRow}>
          <Text>Subtotal:</Text>
          <Text>R{subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text>Bundle Discount:</Text>
          <Text>-R{discount.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text>VAT (15%):</Text>
          <Text>R{vat.toFixed(2)}</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalLabel}>R{total.toFixed(2)}</Text>
        </View>

        {/* Get Quote Button */}
        <TouchableOpacity
          style={styles.quoteButton}
          onPress={() => {
            // contact details validation
            if (!name.trim() || !phone.trim() || !email.trim()) {
              setQuoteError('Please fill in your details.');
              setQuoteModalVisible(true);
              return;
            }

            // email validation - must contain @gmail.com
            if (!email.toLowerCase().endsWith('@gmail.com')) {
              setQuoteError('Please enter a valid Email address');
              setQuoteModalVisible(true);
              return;
            }

            // phone validation - exactly 10 digits
            const digitsOnly = phone.replace(/\D/g, '');
            if (digitsOnly.length !== 10) {
              setQuoteError('Please enter a valid 10-digit phone number.');
              setQuoteModalVisible(true);
              return;
            }

            // course selection validation
            if (selectedCourses.length === 0) {
              setQuoteError('Please select at least one course.');
              setQuoteModalVisible(true);
              return;
            }

            // all valid -> show success modal
            setQuoteError(null);
            setQuoteModalVisible(true);
          }}
        >
          <Text style={styles.quoteText}>Request Consultant</Text>
        </TouchableOpacity>


        {/* Success/Error Modal */}
        <Modal
          visible={quoteModalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setQuoteModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              {quoteError ? (
                <>
                  <Text style={styles.modalErrorTitle}>Please check details</Text>
                  <View style={styles.modalBody}>
                    <Text style={styles.modalErrorText}>{quoteError}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.modalErrorButton}
                    onPress={() => setQuoteModalVisible(false)}
                  >
                    <Text style={styles.modalErrorButtonText}>
                      {quoteError.includes('select') ? 'Select Courses' : 'Fill Details'}
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Text style={styles.modalTitle}>
                    <Text style={styles.emoji}>🎉</Text> Thank you! <Text style={styles.emoji}>🎉</Text>
                  </Text>
                  <View style={styles.modalBody}>
                    <Text style={styles.modalSuccessText}>
                      Your Information has been saved 🎊
                    </Text>
                    <Text style={styles.modalInfoText}>
                      A consultant will contact you shortly to finalize your booking and answer any questions.
                    </Text>
                  </View>
                  <View style={styles.modalButtonRow}>
                    <TouchableOpacity
                      style={[styles.modalActionButton, styles.modalCancelButton]}
                      onPress={() => setQuoteModalVisible(false)}
                    >
                      <Text style={styles.modalButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.modalActionButton, styles.modalSignUpButton]}
                      onPress={() => {
                        setQuoteModalVisible(false);
                        navigation.navigate('SignUp');
                      }}
                    >
                      <Text style={styles.modalButtonText}>Sign up</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
// ==================== STYLES ====================//
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFFDFB", // soft white background
  },

  /* Header */
  mainTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 16,
    textAlign: "center",
    color: "#2E2E2E",
  },

  /* Section headers */
  sectionHeader: {
    backgroundColor: "#E5784C", // warm orange
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginTop: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#FFF",
    marginTop: 2,
  },

  /* Input fields */
  input: {
    borderWidth: 2,
    borderColor: "#E5784C",
    backgroundColor: "#FFFFFF",
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    fontSize: 15,
    color: "#333",
    shadowColor: "#171A1F",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  /* Course selection */
  selectTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 10,
    color: "#2E2E2E",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5784C",
    borderWidth: 4,
    borderColor: "#E5784C",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 12,
    shadowColor: "#171A1F",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  courseText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
  },
  coursePrice: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#333",
  },

  /* Summary section */
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
    paddingHorizontal: 4,
  },
  totalRow: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    paddingTop: 10,
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000",
  },

  /* Buttons */
  quoteButton: {
    backgroundColor: "#00B6B2", // teal
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  quoteText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  signUpButton: {
    backgroundColor: "#00B6B2",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  signUpText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFDFB',
    borderRadius: 14,
    padding: 18,
    elevation: 6,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#E5784C',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalBody: {
    marginBottom: 14,
  },
  modalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalCloseButton: {
    flex: 1,
    marginRight: 8,
    backgroundColor: '#E5784C',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalSignUpButton: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: '#00B6B2',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  modalSuccessText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalInfoText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  modalErrorText: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  modalErrorTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#E5784C',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalErrorButton: {
    backgroundColor: '#E5784C',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  modalErrorButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalActionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  modalCancelButton: {
    backgroundColor: '#00B6B2',
  },
  modalSignUpButton: {
    backgroundColor: '#E5784C',
  },
  emoji: {
    fontSize: 24,
  },
});
