import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, ScrollView, TextInput, Modal } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';
import { Ionicons } from '@expo/vector-icons';

/*--CODE ATTRIBUTION--*/
/*--TITLE: TypeScript Object Types--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/typescript/typescript_object_types.php--*/

type CourseListNavProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

interface Props {// Props for CourseListScreen component
  navigation: CourseListNavProp;// Navigation prop
}
/*--CODE ATTRIBUTION--*/
/*--TITLE: TypeScript Arrays--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/typescript/typescript_arrays.php--*/

// ✅ COURSES WITH IMAGE URLS ADDED AND BADGES , DESCRIPTIONS, RATINGS ,REVIEWS , LEARNING OUTCOMES AND CATEGORIES
const courses = [
  {
    id: '1',
    title: 'First Aid & CPR',
    price: 1500,
    duration: '6 months',
    image: 'https://i.pinimg.com/1200x/04/5f/3a/045f3abf8f6deb08d87fec92b15b1f3e.jpg',
    badge: 'Popular',
    category: 'Health & Safety',
    shortDescription: 'Learn essential CPR & first aid techniques. Emergency response and medical care fundamentals.',
    fullDescription:
      'Learn essential first aid skills, CPR techniques, wound care, emergency response, and how to handle medical emergencies professionally. This comprehensive course covers vital life-saving knowledge applicable in various real-world scenarios, empowering you to act confidently when it matters most. Perfect for domestic workers, gardeners, and anyone seeking critical safety skills.',
    rating: 4.8,
    reviews: 124,
    learnList: [
      'Wounds and bleeding management',
      'Burns and fractures treatment',
      'CPR and rescue breathing techniques',
      'Emergency scene management',
      'Respiratory distress response',
      'Choking prevention and intervention',
    ]
  },
  {
    id: '2',
    title: 'Sewing & Tailoring',
    price: 1500,
    duration: '6 months',
    image: 'https://i.pinimg.com/736x/fd/6e/a0/fd6ea049e37ed3289e21a0c8be3986e4.jpg',
    badge: 'New',
    category: 'Creative Arts',
    shortDescription: 'Master sewing and pattern making skills. Creative making and garment construction.',
    fullDescription:
      'This course equips learners with sewing, tailoring, and pattern-making techniques. You will explore hand-stitching, fabric cutting, machine sewing, alterations, and advanced tailoring skills. By the end, you will be able to create and repair garments confidently, unlocking opportunities in fashion and tailoring businesses.',
    rating: 4.9,
    reviews: 89,
    learnList: [
      'Basic and advanced stitching techniques',
      'Pattern making and fabric cutting',
      'Garment fitting and alterations',
      'Finishing techniques for professional results',
      'Clothing repair and upcycling'
    ]
  },
  {
    id: '3',
    title: 'Landscaping',
    price: 1500,
    duration: '6 months',
    image: 'https://i.pinimg.com/736x/eb/cc/f7/ebccf7a13b8c53d7ec3e8e80af975977.jpg',
    category: 'Outdoor Skills',
    shortDescription: 'Design and maintain outdoor spaces. Garden planning and landscape design.',
    fullDescription:
      'Discover the art and science of landscaping with this hands-on course. Learn about soil preparation, plant selection, and outdoor design techniques. The course also covers sustainable gardening practices, irrigation, and seasonal care, making you confident in creating and maintaining beautiful green spaces.',
    rating: 4.7,
    reviews: 156,
    learnList: [
      'Garden planning and design',
      'Soil preparation and fertilization',
      'Plant care and maintenance',
      'Sustainable landscaping practices',
      'Irrigation and water management'
    ]
  },
  {
    id: '4',
    title: 'Life Skills',
    price: 1500,
    duration: '6 months',
    image: 'https://i.pinimg.com/736x/35/19/2e/35192e0a12fa656d51d108e9f98bde02.jpg',
    category: 'Personal Development',
    shortDescription: 'Develop essential life skills for personal and professional success.',
    fullDescription:
      'This course is designed to build critical life skills that improve confidence, communication, and decision-making. You will learn about financial literacy, time management, workplace etiquette, and problem-solving. The course also emphasizes emotional intelligence, resilience, and interpersonal skills, equipping learners to thrive in both personal and professional environments.',
    rating: 4.7,
    reviews: 112,
    learnList: [
      'Effective communication skills',
      'Financial literacy and budgeting',
      'Time management and organization',
      'Problem-solving and decision-making',
      'Workplace etiquette and professionalism',
      'Emotional intelligence and resilience'
    ]
  },
  {
    id: '5',
    title: 'Cooking',
    price: 750,
    duration: '6 weeks',
    image: 'https://i.pinimg.com/736x/60/89/44/6089449b8a09977034ae8ba5c516ae6f.jpg',
    category: 'Culinary Arts',
    shortDescription: 'Learn cooking skills and food preparation techniques.',
    fullDescription:
      'Learn essential cooking techniques and meal preparation skills. This course covers everything from basic knife handling and food safety to mastering different cooking methods such as boiling, sautéing, roasting, and baking. You will also learn how to plan balanced meals, use spices effectively, and prepare both traditional and modern dishes with confidence. Perfect for beginners who want to improve their everyday cooking, as well as domestic workers seeking professional kitchen skills.',
    rating: 4.6,
    reviews: 203,
    learnList: [
      'Basic knife and food preparation skills',
      'Cooking methods: boiling, frying, baking',
      'Meal planning and nutrition basics',
      'Food hygiene and kitchen safety',
      'Creative recipe development'
    ]
  },
  {
    id: '6',
    title: 'Child Minding',
    price: 750,
    duration: '6 weeks',
    image: 'https://i.pinimg.com/736x/33/a6/4c/33a64c623e1505aac0de9a5faf16f584.jpg',
    category: 'Childcare',
    shortDescription: 'Childcare and early childhood development basics.',
    fullDescription:
      'This course introduces the essential skills for safe and nurturing childcare. Learn about child safety, early childhood development, nutrition, hygiene, and how to engage children through play and learning activities. Ideal for domestic workers, caregivers, and anyone looking to work in childcare settings.',
    rating: 4.8,
    reviews: 98,
    learnList: [
      'Child safety and first aid basics',
      'Early childhood development',
      'Feeding and nutrition for children',
      'Hygiene and health practices',
      'Engaging play and learning activities'
    ]
  },
  {
    id: '7',
    title: 'Garden Maintenance',
    price: 750,
    duration: '6 weeks',
    image: 'https://i.pinimg.com/736x/c1/d1/04/c1d1043e31db24be7f996c36c884471a.jpg',
    category: 'Outdoor Skills',
    shortDescription: 'Learn proper garden care and maintenance techniques.',
    fullDescription:
      'This course focuses on the practical skills needed to maintain gardens and outdoor spaces. Learn about lawn care, weeding, pruning, pest control, and seasonal garden upkeep. The training emphasizes both efficiency and sustainability, preparing you to maintain gardens that thrive year-round.',
    rating: 4.5,
    reviews: 67,
    learnList: [
      'Lawn care and mowing techniques',
      'Pruning and trimming plants',
      'Weeding and soil management',
      'Pest and disease control',
      'Seasonal garden maintenance'
    ]
  },
];

import Logo from '../assets/logo.png';// Importing logo image
/*--CODE ATTRIBUTION--*/
/*--TITLE: React Components--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/react/react_components.asp--*/

export default function CourseListScreen({ navigation }: Props) {// Props for CourseListScreen component
  /*--CODE ATTRIBUTION--*/
/*--TITLE: React Components--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/react/react_components.asp--*/

  const [selectedCourse, setSelectedCourse] = React.useState(null);// Selected course state
  const [searchText, setSearchText] = useState('');// Search text state
  const [filteredCourses, setFilteredCourses] = useState(courses);// Filtered courses state
  const [filterModalVisible, setFilterModalVisible] = useState(false);// Filter modal visibility state
  /*--CODE ATTRIBUTION--*/
  /*--TITLE: TypeScript Functions--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/typescript/typescript_functions.php--*/
  const handleSearch = (text) => {// Handle search input
    setSearchText(text);// Update search text state
    const filtered = courses.filter(course =>// Filter courses based on search text
      course.title.toLowerCase().includes(text.toLowerCase())// Case-insensitive match
    );
    setFilteredCourses(filtered);// Update filtered courses state
  };

  const filterByDuration = (duration: string) => {// Filter courses by duration
    setFilterModalVisible(false);// Close filter modal
    if (duration === 'all') {// Show all courses
      setFilteredCourses(courses);// Update filtered courses state
    } else {// Filter by specific duration
      const filtered = courses.filter(course => course.duration === duration);
      setFilteredCourses(filtered);// Update filtered courses state
    }
  };
    /*--CODE ATTRIBUTION--*/
  /*--TITLE: React Lists and Keys--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_lists.asp--*/

  const renderCourseCard = ({ item }) => (// Render individual course card
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.courseImage} />
        {item.badge && (// Display badge if available
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.badge}</Text>
          </View>
        )}
      </View>

      <View style={styles.contentContainer}>
        {item.category && (// Display category badge if available
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        )}

        <Text style={styles.title}>{item.title}</Text>

        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star" size={14} color="#FFD700" />
          <Ionicons name="star-outline" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating} ({item.reviews}) • {item.duration}</Text>
        </View>

        <Text style={styles.description}>{item.shortDescription}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>R{item.price}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setSelectedCourse(item)}
          >
            <Text style={styles.buttonText}>View Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
 /*--CODE ATTRIBUTION--*/
  /*--TITLE: React Conditional Rendering--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_conditional_rendering.asp--*/
  if (selectedCourse) {// If a course is selected, show course detail view
    return (// Course Detail View
      <View style={styles.detailContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TouchableOpacity
            style={styles.backButton}// Back button to return to course list
            onPress={() => setSelectedCourse(null)}// Close course detail view
          >
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>

          {selectedCourse.image && (// Display course image if available
            <Image
              source={{ uri: selectedCourse.image }}// Course image source
              style={styles.detailImage}// Course image style
              resizeMode="cover"
            />
          )}

          <View style={styles.detailContent}>
            <Text style={styles.detailTitle}>
              {selectedCourse.title} ({selectedCourse.duration})
            </Text>

            <View style={styles.detailRatingContainer}>
              <Ionicons name="star" size={16} color="#00b6b2" />
              <Text style={styles.detailRatingText}>
                {selectedCourse.rating} ({selectedCourse.reviews} reviews)
              </Text>
            </View>

            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.descriptionText}>{selectedCourse.fullDescription}</Text>

            <Text style={styles.sectionTitle}>What You'll Learn:</Text>
            {selectedCourse.learnList.map((item, index) => (
              <View key={index} style={styles.learnItem}>
                <Ionicons name="checkmark-circle" size={20} color="#00b6b2" />
                <Text style={styles.learnText}>{item}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.detailPrice}>R{selectedCourse.price}</Text>
            <Text style={styles.paymentText}>One-time payment</Text>
          </View>
          <TouchableOpacity 
            style={styles.enrollButton}// Enroll button
            onPress={() => {
              setSelectedCourse(null);
              navigation.navigate('MainTabs' as any, { // Navigate to MainTabs navigator
                screen: 'Fees' 
              });
            }}
          >
            <Text style={styles.enrollButtonText}>Enroll Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (// Course List View
    <View style={styles.container}>
      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={renderCourseCard}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.headerCard}>
              <View style={styles.headerContent}>
                <View style={styles.logoTextContainer}>
                  <Image source={Logo} style={styles.logo} resizeMode="contain" />
                  <Text style={styles.headerMessage}>
                    Empowering the Nation – Unlock Your Potential with Skills that Change Lives.
                  </Text>
                </View>
                <TouchableOpacity 
                  style={styles.signUpButton}// Sign Up button style
                  onPress={() => navigation.navigate('SignUp' as any)}
                >
                  <Text style={styles.signUpButtonText}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.searchContainer}>
              <Ionicons
                name="search"
                size={24}// Search icon size
                color="#888"
                style={styles.searchIcon}
              />
              <TextInput
                style={styles.searchBar}
                placeholder="Search courses..."
                value={searchText}
                onChangeText={handleSearch}
              />
              <TouchableOpacity onPress={() => setFilterModalVisible(true)}>
                <Ionicons
                  name="options-outline"
                  size={28}
                  color="#007AFF"
                  style={styles.filterIcon}
                />
              </TouchableOpacity>
            </View>

            <Modal
              animationType="slide"
              transparent={true}
              visible={filterModalVisible}
              onRequestClose={() => {
                setFilterModalVisible(!filterModalVisible);
              }}
            >
              <View style={styles.centeredView}>
                <View style={styles.modalView}>
                  <Text style={styles.modalTitle}>Filter by Duration</Text>
                  <TouchableOpacity
                    style={styles.filterOption}
                    onPress={() => filterByDuration('all')}
                  >
                    <Text>All Durations</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.filterOption}
                    onPress={() => filterByDuration('6 months')}
                  >
                    <Text>6 Months</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.filterOption}
                    onPress={() => filterByDuration('6 weeks')}
                  >
                    <Text>6 Weeks</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setFilterModalVisible(false)}
                  >
                    <Text style={styles.closeButtonText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16, flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  card: {
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    borderColor: '#f7925b',
  },
  imageContainer: {
    width: '100%',
    height: 150,
    position: 'relative',
  },
  courseImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#333',
  },
  contentContainer: {
    backgroundColor: '#fff',
    borderColor: "#f64d0aff",
    padding: 16,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 11,
    color: '#000000ff',
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000'
  },
  description: {
    fontSize: 13,
    color: '#000000ff',
    marginTop: 6,
    opacity: 0.9,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingText: {
    marginLeft: 6,
    fontSize: 12,
    color: '#000000ff',
    opacity: 0.8,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000ff'
  },
  button: {
    backgroundColor: '#00b6b2',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13
  },
  headerCard: {
    backgroundColor: '#f7925b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoTextContainer: {
    flex: 1,
    alignItems: 'center',
    marginRight: 12,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 8
  },
  headerMessage: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center'
  },
  signUpButton: {
     position: 'absolute',
    top: -9,
    right: -9,
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    zIndex: 20,
  },
  signUpButtonText: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 14,
  },
  detailContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 16,
    zIndex: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  detailImage: {
    width: '100%',
    height: 250,
  },
  detailContent: {
    padding: 16,
    paddingBottom: 100,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
    backgroundColor: '#fff',
  },
  detailRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailRatingText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 12,
    color: '#333',
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
    marginBottom: 8,
  },
  learnItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  learnText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  detailPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  paymentText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  enrollButton: {
    backgroundColor: '#00b6b2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  enrollButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D3D3D3',
    borderRadius: 8,
    marginHorizontal: 16,
    marginLeft: 1,
    marginRight: 1,
    marginBottom: 16,
    borderColor: '#ddd',
    borderWidth: 1,
    paddingHorizontal: 10,
  },
  searchBar: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  filterIcon: {
    marginLeft: 8,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  filterOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    width: '100%',
    alignItems: 'center',
  },
  closeButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    marginTop: 15,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});