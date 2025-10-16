import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Checkbox from 'expo-checkbox';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

interface Course {
  id: string;
  title: string;
  price: number;
  duration: string;
}

const courses: Course[] = [
  { id: '1', title: 'First Aid & CPR', price: 1500, duration: '6 months' },
  { id: '2', title: 'Life Skills', price: 1500, duration: '6 months' },
  { id: '3', title: 'Sewing & Tailoring', price: 1500, duration: '6 months' },
  { id: '4', title: 'Landscaping', price: 1500, duration: '6 months' },
  { id: '5', title: 'Child Minding', price: 750, duration: '6 weeks' },
  { id: '6', title: 'Cooking', price: 750, duration: '6 weeks' },
  { id: '7', title: 'Garden Maintenance', price: 750, duration: '6 weeks' },
];

export default function CalculatorScreen() {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const toggleCourse = (id: string) => {
    setSelectedCourses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const subtotal = selectedCourses.reduce((sum, id) => {
    const course = courses.find((c) => c.id === id);
    return sum + (course ? course.price : 0);
  }, 0);

  const discount = selectedCourses.length >= 2 ? subtotal * 0.1 : 0; // 10% bundle discount
  const vat = (subtotal - discount) * 0.15; // 15% VAT
  const total = subtotal - discount + vat;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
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
          onPress={() =>
            alert(
              `Quote sent!\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nTotal: R${total.toFixed(2)}`
            )
          }
        >
          <Text style={styles.quoteText}>Get Quote</Text>
        </TouchableOpacity>

        {/* Sign Up Button */}
        <TouchableOpacity
          style={styles.signUpButton}
          onPress={() => navigation.navigate('SignUp')}
        >
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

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
});
