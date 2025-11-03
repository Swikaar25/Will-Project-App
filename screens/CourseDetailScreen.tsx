import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';
import { Ionicons } from '@expo/vector-icons';


//Code Attribution
//Title: TypeScript Object Types
//Author: W3Schools
//Date: 18 October 2025
//Version: Not specified
//Availability: https://www.w3schools.com/typescript/typescript_object_types.php

// ==================== TYPES ====================//
type CourseDetailRouteProp = RouteProp<RootStackParamList, 'CourseDetail'>;// Route prop type for CourseDetail screen
type CourseDetailNavProp = StackNavigationProp<RootStackParamList, 'CourseDetail'>;// Navigation prop type for CourseDetail screen

interface Props {// Props for CourseDetailScreen component
  route: CourseDetailRouteProp;// Route prop
  navigation: CourseDetailNavProp;// Navigation prop
}

//Code Attribution
//Title: TypeScript Functions
//Author: W3Schools
//Date: 18 October 2025
//Version: Not specified
//Availability: https://www.w3schools.com/typescript/typescript_functions.php

// ==================== MAIN COMPONENT ====================//
export default function CourseDetailScreen({ route, navigation }: Props) {
  //get course data from navigation params
  const { course } = route.params;

 // ==================== HANDLERS ====================//
  // Handler for enrolling in the course
  const handleEnroll = () => {
    // Navigate to Fees tab in MainTabs navigator
    navigation.navigate('MainTabs', { screen: 'Fees' });
  };
    // ==================== RENDER ====================//
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Title & Duration */}
        <Text style={styles.title}>
          {course.title}
        </Text>
        <Text style={styles.duration}>
          {course.duration}
        </Text>

        {/* Rating */}
        <View style={styles.ratingContainer}>
          <View style={styles.ratingStars}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingValue}>{course.rating}</Text>
          </View>
          <Text style={styles.reviews}>({course.reviews} reviews)</Text>
        </View>

        {/* Overview */}
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.description}>
          {course.fullDescription}
        </Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* What You'll Learn */}
        <Text style={styles.sectionTitle}>What You'll Learn:</Text>
        {course.learnList.map((item: string, index: number) => (
          <View key={index} style={styles.learnItem}>
            <Ionicons name="checkmark-circle" size={18} color="#00b6b2" />
            <Text style={styles.learnText}>{item}</Text>
          </View>
        ))}
      </ScrollView>
//
      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>R{course.price}</Text>
          <Text style={styles.paymentText}>One-time payment

          </Text>
        </View>
        <TouchableOpacity 
          style={styles.enrollButton}
          // navigate to the Fees tab inside the MainTabs navigator
          
          onPress={() => navigation.navigate('MainTabs', { screen: 'Fees' })}
      
        >
          <Text style={styles.enrollText}>Enroll Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
// ==================== STYLES ====================//
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  
  header: {
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    textAlign: 'center',
    marginHorizontal: 16,
    marginBottom: 4,
    color: '#000'
  },
  duration: {
    fontSize: 16,
    color: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  ratingContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginHorizontal: 16, 
    marginBottom: 24,
  },
  ratingStars: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  ratingValue: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  reviews: { 
    fontSize: 14, 
    color: '#666' 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 12, 
    marginHorizontal: 16,
    color: '#000'
  },
  description: { 
    fontSize: 15, 
    lineHeight: 22, 
    color: '#333', 
    marginHorizontal: 16, 
    marginBottom: 20,
    textAlign: 'left'
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 16,
    marginVertical: 20,
  },
  learnItem: { 
    flexDirection: 'row', 
    alignItems: 'flex-start',
    marginBottom: 12, 
    marginHorizontal: 16,
  },
  learnText: { 
    marginLeft: 8, 
    fontSize: 14, 
    color: '#333',
    flex: 1,
    lineHeight: 20,
  },
  bottomBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16, 
    borderTopWidth: 1, 
    borderColor: '#e0e0e0', 
    backgroundColor: '#fff',
  },
  priceContainer: {
    flex: 1,
  },
  price: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#000', 
  },
  paymentText: { 
    fontSize: 12, 
    color: '#666', 
    marginTop: 2,
  },
  enrollButton: { 
    backgroundColor: '#00b6b2', 
    paddingHorizontal: 24, 
    paddingVertical: 12, 
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  enrollText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 16,
  },
});